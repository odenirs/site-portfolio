"""Cenário reproduzível e isolado. Nenhum dado de clientes reais."""
from datetime import datetime, timedelta
from random import Random

from .loja import agora, conectar, inicializar, movimentar

# Nome, categoria, preço, saldo final e ponto de reposição
CATALOGO = [
    ("Pão francês", "Pães", 1.25, 146, 60),
    ("Croissant", "Pães", 9.5, 28, 15),
    ("Pão de queijo", "Salgados", 4.5, 42, 25),
    ("Bolo de cenoura", "Doces", 8, 7, 10),
    ("Cappuccino", "Bebidas", 8.5, 52, 20),
    ("Coxinha", "Salgados", 6, 16, 12),
    ("Cookie de chocolate", "Doces", 7, 8, 10),
    ("Pão italiano", "Pães", 18, 19, 8),
    ("Rolinho de canela", "Doces", 10, 4, 6),
]
NOMES = ("Mariana Costa", "João Pereira", "Camila Santos", "Rafael Lima", "Beatriz Alves",
         "Lucas Martins", "Fernanda Rocha", "Ricardo Melo", "Helena Gomes", "Gabriel Dias",
         "Sofia Ramos", "Carla Ribeiro", "Bruno Silva", "Júlia Monteiro", "Ana Souza",
         "Pedro Barros", "Larissa Ferreira", "Amanda Leal", "Thiago Santos", "Felipe Oliveira")


def exemplo(instante=None):
    db = conectar()
    inicializar(db)
    rnd = Random(72)
    fim = datetime.fromisoformat(instante or agora())
    quantidades = [18, 26, 20, 27, 24, 22, 28, 20, 31, 24, 37, 29, 34, 39]
    vendas = []
    saldos = [p[3] for p in CATALOGO]
    for dias in reversed(range(60)):
        dia = (fim - timedelta(days=dias)).replace(hour=0, minute=0, second=0)
        entregue = quantidades[-dias-1] if dias < 14 else rnd.randint(17, 36)
        estados = ["entregue"] * entregue + ["cancelado"]
        if not dias:
            estados += ["pronto", "em_producao", "recebido", "pronto", "entregue", "em_producao", "recebido"]
        minutos = (fim.hour * 60 + fim.minute) if not dias else 1120
        inicio = min(390, minutos // 2)
        for n, estado in enumerate(estados, 1):
            hora = dia + timedelta(minutes=inicio + (minutos-inicio)*n//len(estados))
            itens = {}
            while len(itens) < 2:
                i = rnd.choices(range(9), weights=[24, 18, 19, 10, 15, 9, 5, 4, 4])[0]
                itens[i] = rnd.randint(3, 9) if not i else rnd.randint(1, 3)
            if dias == 0 and estado != "entregue":
                itens = {n % 3: 2, 4: 1}
            if estado == "entregue":
                for i, qtd in itens.items():
                    saldos[i] += qtd
            vendas.append((hora, estado, itens, rnd.randint(1, len(NOMES))))
    with db:
        db.executemany("INSERT INTO clientes(nome) VALUES(?)", [(nome,) for nome in NOMES])
        for i, (nome, categoria, preco, _, minimo) in enumerate(CATALOGO):
            db.execute("""INSERT INTO produtos(nome,preco,estoque_minimo,categoria,foto)
                          VALUES(?,?,?,?,?)""", (nome, preco, minimo, categoria, i))
            movimentar(db, i+1, saldos[i], "Estoque inicial", str(fim - timedelta(days=60)))
        for n, (hora, estado, itens, cliente) in enumerate(vendas):
            if n >= len(vendas)-7:
                cliente = len(vendas)-n
            entregue = estado == "entregue"
            entrega = str(min(fim, hora + timedelta(minutes=10))) if entregue else None
            oid = db.execute("""INSERT INTO pedidos(cliente_id,data_pedido,status,data_entrega)
                                VALUES(?,?,?,?)""", (cliente, str(hora), estado, entrega)).lastrowid
            for i, qtd in itens.items():
                db.execute("INSERT INTO itens_pedido VALUES(?,?,?,?)", (oid, i+1, qtd, CATALOGO[i][2]))
                if entregue:
                    movimentar(db, i+1, -qtd, f"pedido {oid}", entrega)
    dados = db.serialize()
    db.close()
    return dados
