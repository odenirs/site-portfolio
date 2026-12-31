"""Demonstração sem estado do servidor. Apenas a base de exemplo é compartilhada."""
import json
from contextlib import closing
from datetime import datetime
from functools import lru_cache

from padaria.demo import exemplo
from padaria.loja import agora, conectar, consultar, executar

LIMITE = 128 * 1024


@lru_cache(maxsize=2)
def base(minuto):
    return exemplo(minuto)


def simular(requisicao):
    atual = agora()
    anterior = requisicao.get("history", [])
    comando = requisicao.get("command")
    if not isinstance(anterior, list) or not isinstance(comando, dict):
        raise ValueError("Formato de pedido inválido.")
    if comando.get("action") == "reset":
        anterior = []
    if len(anterior) >= 120:
        raise ValueError("Reinicie a demonstração após 120 operações.")
    if requisicao.get("day", atual[:10]) != atual[:10] and anterior:
        raise ValueError("O dia mudou. Recarregue a demonstração.")
    with closing(conectar()) as db:
        # O navegador não envia SQL nem arquivos SQLite, só ações de domínio.
        db.deserialize(base(atual[:16]))
        for item in anterior:
            if not isinstance(item, dict) or not isinstance(item.get("command"), dict):
                raise ValueError("Histórico inválido.")
            momento = datetime.fromisoformat(item["at"]).strftime("%Y-%m-%d %H:%M:%S")
            if momento[:10] != atual[:10]:
                raise ValueError("Recarregue a demonstração para iniciar o dia.")
            executar(db, item["command"], momento)
        mensagem = "Demonstração reiniciada."
        if comando.get("action") != "reset":
            mensagem = executar(db, comando, atual)
        return dict(**consultar(db), demo=True, at=atual, message=mensagem)


def app(environ, start_response):
    status = "200 OK"
    try:
        if environ.get("REQUEST_METHOD") == "GET":
            dados = simular({"command": {"action": "reset"}})
        elif environ.get("REQUEST_METHOD") == "POST":
            tamanho = int(environ.get("CONTENT_LENGTH") or 0)
            if not 0 < tamanho <= LIMITE:
                raise ValueError("Requisição fora do limite. Reinicie a demonstração.")
            req = json.loads(environ["wsgi.input"].read(tamanho))
            if not isinstance(req, dict):
                raise ValueError("Comando inválido.")
            dados = simular(req)
        else:
            status, dados = "405 Method Not Allowed", {"message": "Método indisponível."}
    except (KeyError, TypeError, RecursionError, OverflowError):
        status, dados = "400 Bad Request", {"message": "Dados inválidos."}
    except ValueError as erro:
        status, dados = "400 Bad Request", {"message": str(erro)[:150]}
    corpo = json.dumps(dados, ensure_ascii=True, separators=(",", ":")).encode()
    start_response(status, [
        ("Content-Type", "application/json; charset=utf-8"),
        ("Cache-Control", "private, no-store"),
        ("Content-Length", str(len(corpo))),
    ])
    return [corpo]
