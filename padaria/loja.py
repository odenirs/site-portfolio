"""Regras transacionais da padaria. A API usa centavos e horários de Recife."""
import sqlite3
from contextlib import contextmanager
from datetime import datetime
from decimal import Decimal, ROUND_HALF_UP
from zoneinfo import ZoneInfo

ABERTOS = ("recebido", "em_producao", "pronto")
PROXIMO = dict(zip(ABERTOS, ("em_producao", "pronto", "entregue")))
CATEGORIAS = ("Pães", "Salgados", "Doces", "Bebidas", "Outros")


def agora():
    return datetime.now(ZoneInfo("America/Recife")).strftime("%Y-%m-%d %H:%M:%S")


def centavos(valor):
    return int((Decimal(str(valor)) * 100).to_integral_value(rounding=ROUND_HALF_UP))


def conectar(caminho=":memory:"):
    db = sqlite3.connect(caminho, timeout=5)
    db.row_factory = sqlite3.Row
    db.execute("PRAGMA foreign_keys = ON")
    return db


@contextmanager
def escrita(db):
    # Bloqueia antes de ler o saldo, inclusive quando há dois operadores.
    with db:
        db.execute("BEGIN IMMEDIATE")
        yield


def inicializar(db):
    db.executescript("""
        CREATE TABLE IF NOT EXISTS produtos (
            id INTEGER PRIMARY KEY AUTOINCREMENT, nome TEXT NOT NULL UNIQUE,
            preco REAL NOT NULL, estoque_atual INTEGER DEFAULT 0,
            estoque_minimo INTEGER DEFAULT 10
        );
        CREATE TABLE IF NOT EXISTS clientes (
            id INTEGER PRIMARY KEY AUTOINCREMENT, nome TEXT NOT NULL, telefone TEXT
        );
        CREATE TABLE IF NOT EXISTS pedidos (
            id INTEGER PRIMARY KEY AUTOINCREMENT, cliente_id INTEGER REFERENCES clientes(id),
            data_pedido TEXT DEFAULT (datetime('now','localtime')), status TEXT DEFAULT 'recebido'
        );
        CREATE TABLE IF NOT EXISTS itens_pedido (
            pedido_id INTEGER REFERENCES pedidos(id), produto_id INTEGER REFERENCES produtos(id),
            quantidade INTEGER NOT NULL, preco_unit REAL NOT NULL,
            PRIMARY KEY (pedido_id, produto_id)
        );
        CREATE TABLE IF NOT EXISTS movimentacao_estoque (
            id INTEGER PRIMARY KEY AUTOINCREMENT, produto_id INTEGER REFERENCES produtos(id),
            tipo TEXT NOT NULL, quantidade INTEGER NOT NULL,
            data_mov TEXT DEFAULT (datetime('now','localtime')), origem TEXT
        );
        CREATE INDEX IF NOT EXISTS idx_itens_produto ON itens_pedido(produto_id);
        CREATE INDEX IF NOT EXISTS idx_pedidos_status ON pedidos(status);
    """)
    with escrita(db):
        # Migração aditiva da primeira versão, sem alterar saldos ou preços.
        for tabela, coluna, tipo in (
            ("produtos", "categoria", "TEXT NOT NULL DEFAULT 'Outros'"),
            ("produtos", "foto", "INTEGER"),
            ("pedidos", "data_entrega", "TEXT"),
        ):
            if coluna not in [r["name"] for r in db.execute(f"PRAGMA table_info({tabela})")]:
                db.execute(f"ALTER TABLE {tabela} ADD COLUMN {coluna} {tipo}")
        db.execute("""UPDATE pedidos SET data_entrega = COALESCE(
                      (SELECT MAX(data_mov) FROM movimentacao_estoque
                       WHERE tipo = 'saida' AND origem = 'pedido ' || pedidos.id), data_pedido)
                      WHERE status = 'entregue' AND data_entrega IS NULL""")


def inteiro(v, minimo=1, maximo=1_000_000):
    if type(v) is not int or not minimo <= v <= maximo:
        raise ValueError(f"Informe um número inteiro entre {minimo} e {maximo}.")
    return v


def texto(v, limite=80, opcional=False):
    if not isinstance(v, str) or len(v) > limite or (not opcional and not v.strip()):
        raise ValueError("Confira os campos do formulário.")
    return " ".join(v.split())


def produto(db, pid):
    row = db.execute("SELECT * FROM produtos WHERE id=?", (inteiro(pid),)).fetchone()
    if not row:
        raise ValueError("Produto não encontrado.")
    return row


def movimentar(db, pid, qtd, origem, data):
    db.execute("UPDATE produtos SET estoque_atual=estoque_atual+? WHERE id=?", (qtd, pid))
    db.execute("""INSERT INTO movimentacao_estoque(produto_id,tipo,quantidade,data_mov,origem)
                  VALUES(?,?,?,?,?)""", (pid, "entrada" if qtd > 0 else "saida", abs(qtd), data, origem))


def salvar_produto(db, dados, data):
    nome = texto(dados.get("name"))
    pid = dados.get("id")
    preco = inteiro(dados.get("price"), 1, 10_000_000) / 100
    minimo = inteiro(dados.get("min"), 0)
    categoria = dados.get("category")
    foto = dados.get("photo")
    if foto is not None:
        inteiro(foto, 0, 8)
    if categoria not in CATEGORIAS:
        raise ValueError("Categoria inválida.")
    if any(r["nome"].casefold() == nome.casefold() and r["id"] != pid
           for r in db.execute("SELECT id,nome FROM produtos")):
        raise ValueError("Já existe um produto com esse nome.")
    valores = (nome, preco, minimo, categoria, foto)
    if pid is not None:
        produto(db, pid)
        db.execute("UPDATE produtos SET nome=?,preco=?,estoque_minimo=?,categoria=?,foto=? WHERE id=?",
                   (*valores, pid))
        return "Produto atualizado."
    qtd = inteiro(dados.get("stock"), 0)
    novo = db.execute("""INSERT INTO produtos(nome,preco,estoque_minimo,categoria,foto)
                         VALUES(?,?,?,?,?)""", valores).lastrowid
    if qtd:
        movimentar(db, novo, qtd, "Estoque inicial", data)
    return "Produto cadastrado."


RESERVAS = """SELECT i.produto_id, SUM(i.quantidade) AS qtd
              FROM itens_pedido i JOIN pedidos p ON p.id=i.pedido_id
              WHERE p.status IN ('recebido','em_producao','pronto') GROUP BY i.produto_id"""


def criar_pedido(db, dados, data):
    nome = texto(dados.get("name"))
    telefone = texto(dados.get("phone", ""), 25, True)
    itens = dados.get("items")
    if not isinstance(itens, list) or not 1 <= len(itens) <= 200:
        raise ValueError("Escolha de 1 a 200 produtos.")
    reservas = dict(db.execute(RESERVAS))
    linhas = {}
    for item in itens:
        if not isinstance(item, dict):
            raise ValueError("Item inválido.")
        p = produto(db, item.get("product"))
        qtd = inteiro(item.get("qty"))
        pid = p["id"]
        if pid in linhas:
            raise ValueError("Produto duplicado no pedido.")
        if qtd > p["estoque_atual"] - reservas.get(pid, 0):
            raise ValueError(f"Estoque insuficiente de {p['nome']}.")
        if item.get("price") != centavos(p["preco"]):
            raise ValueError(f"O preço de {p['nome']} mudou. Confira o total.")
        linhas[pid] = (qtd, p["preco"])
    cliente = db.execute("""SELECT id FROM clientes WHERE nome=? COLLATE NOCASE
                            AND COALESCE(telefone,'')=?""", (nome, telefone)).fetchone()
    cid = cliente[0] if cliente else db.execute(
        "INSERT INTO clientes(nome,telefone) VALUES(?,?)", (nome, telefone)).lastrowid
    oid = db.execute("INSERT INTO pedidos(cliente_id,data_pedido) VALUES(?,?)", (cid, data)).lastrowid
    db.executemany("INSERT INTO itens_pedido VALUES(?,?,?,?)",
                   [(oid, pid, *linha) for pid, linha in linhas.items()])
    return f"Pedido #{oid} registrado."


def mudar_status(db, dados, data):
    oid, novo = inteiro(dados.get("id")), dados.get("status")
    row = db.execute("SELECT status FROM pedidos WHERE id=?", (oid,)).fetchone()
    if not row or row[0] not in ABERTOS or novo not in (PROXIMO[row[0]], "cancelado"):
        raise ValueError("Essa alteração de status não é mais possível.")
    if novo == "entregue":
        for pid, qtd in db.execute("SELECT produto_id,quantidade FROM itens_pedido WHERE pedido_id=?", (oid,)):
            p = produto(db, pid)
            if p["estoque_atual"] < qtd:
                raise ValueError(f"Reponha o estoque de {p['nome']} antes da entrega.")
            movimentar(db, pid, -qtd, f"pedido {oid}", data)
    db.execute("UPDATE pedidos SET status=?,data_entrega=? WHERE id=?",
               (novo, data if novo == "entregue" else None, oid))
    return {"entregue": "Entrega registrada e estoque atualizado.",
            "cancelado": "Pedido cancelado e reserva liberada.",
            "pronto": "Pedido pronto para retirada.",
            "em_producao": "Pedido em produção."}[novo]


def executar(db, dados, data=None):
    data = data or agora()
    with escrita(db):
        match dados.get("action"):
            case "product":
                return salvar_produto(db, dados, data)
            case "order":
                return criar_pedido(db, dados, data)
            case "status":
                return mudar_status(db, dados, data)
            case "stock":
                pid = produto(db, dados.get("id"))["id"]
                movimentar(db, pid, inteiro(dados.get("qty")), texto(dados.get("source")), data)
                return "Entrada de estoque registrada."
            case _:
                raise ValueError("Operação inválida.")


def consultar(db):
    """Uma leitura consistente em todas as abas."""
    with db:
        db.execute("BEGIN")
        reservas = dict(db.execute(RESERVAS))
        produtos = [dict(id=p["id"], name=p["nome"], price=centavos(p["preco"]),
                         category=p["categoria"], photo=p["foto"], stock=p["estoque_atual"],
                         reserved=reservas.get(p["id"], 0), min=p["estoque_minimo"])
                    for p in db.execute("SELECT * FROM produtos ORDER BY id")]
        clientes = [dict(r) for r in db.execute(
            "SELECT id,nome AS name,coalesce(telefone,'') AS phone FROM clientes ORDER BY nome")]
        pedidos = {r["id"]: dict(r, items=[], total=0) for r in db.execute(
            """SELECT id,cliente_id AS customer,data_pedido AS created,data_entrega AS delivered,
                      status FROM pedidos ORDER BY id DESC""")}
        for oid, pid, qtd, preco in db.execute("SELECT * FROM itens_pedido"):
            valor = centavos(preco)
            pedidos[oid]["items"].append(dict(product=pid, qty=qtd, price=valor))
            pedidos[oid]["total"] += qtd * valor
        movs = [dict(r) for r in db.execute(
            """SELECT id, produto_id AS product, data_mov AS date, origem AS source,
                      CASE WHEN tipo='entrada' THEN quantidade ELSE -quantidade END AS qty
               FROM movimentacao_estoque ORDER BY id DESC""")]
        return dict(products=produtos, customers=clientes, orders=list(pedidos.values()),
                    moves=movs, categories=CATEGORIAS, today=agora()[:10])
