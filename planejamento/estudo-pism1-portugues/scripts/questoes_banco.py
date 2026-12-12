#!/usr/bin/env python3
"""Baixa o Banco de questões pela rota de LEITURA (GET importar.php?a=ler, paginado) e guarda só as questões de
Língua Portuguesa (códigos POR-) num arquivo local. Também lê GET a=repetidas&parecidas=1&disciplina=Língua Portuguesa.
Nada é gravado no sistema. A credencial vem do proxy (ou de QUARKS_IMPORTACAO_CHAVE, se existir).
Uso: python3 questoes_banco.py SAIDA.json"""
import json, os, ssl, sys, urllib.parse, urllib.request

URL = os.environ.get("QUARKS_IMPORTACAO_URL", "https://sistema.quarksedu.com.br/importar.php")
CHAVE = os.environ.get("QUARKS_IMPORTACAO_CHAVE", "")


def get(params):
    url = URL + "?" + urllib.parse.urlencode(params)
    cab = {"Accept": "application/json", "User-Agent": "quarks-estudo-leitura"}
    if CHAVE:
        cab["X-Quarks-Chave"] = CHAVE
    ctx = ssl.create_default_context(cafile=os.environ.get("SSL_CERT_FILE") or os.environ.get("REQUESTS_CA_BUNDLE") or None)
    with urllib.request.urlopen(urllib.request.Request(url, headers=cab), timeout=180, context=ctx) as r:
        return json.loads(r.read().decode("utf-8"))


def main(saida):
    depois, total, por = "", 0, []
    while True:
        j = get({"a": "ler", "depois": depois, "limite": 500})
        qs = j.get("questoes", [])
        total += len(qs)
        por += [q for q in qs if str(q.get("cod", "")).startswith("POR-")]
        if j.get("fim") or not qs:
            break
        depois = qs[-1]["id"]
    rep = get({"a": "repetidas", "parecidas": "1", "disciplina": "Língua Portuguesa"})
    json.dump({"total_banco": total, "questoes": por, "repetidas": rep}, open(saida, "w", encoding="utf-8"), ensure_ascii=False)
    print(f"banco: {total} questões; POR-: {len(por)}")


if __name__ == "__main__":
    main(sys.argv[1])
