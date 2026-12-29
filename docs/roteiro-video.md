# Demonstração da Fase 3 • 4 min 22 s

O vídeo acompanha uma compra de Pixel Quest na [execução nº 50824558568](https://github.com/Phsynnistro/fcg-orchestration/actions/runs/50824558568). O relógio do ambiente usa UTC. A primeira coluna indica a posição no vídeo, arredondada ao segundo.

| Início | Ação | Como conferir |
|---|---|---|
| 00:00 | Acompanhar a compra até a primeira avaliação | Pedido `01a2990f-d6e1-7900-b87f-388b43c8b40a` |
| 00:18 | Comparar serviços Kubernetes | [Serviços](evidencias/services.txt). Kong recebe as chamadas externas de negócio |
| 00:40 | Fazer as chamadas pelo Kong | [Terminal](evidencias/fluxo.txt). Compare o perfil sem JWT e após o login. Confira também o 404 de `/metrics` |
| 01:07 | Tentar avaliar sem licença e comprar | [HTTP](evidencias/http.json). O 403 indica acesso negado. O 202 confirma a aceitação do pedido |
| 01:27 | Relacionar pagamento, biblioteca e recompra | O pedido aprovado libera a licença. A segunda compra retorna 409 |
| 01:51 | Acompanhar a função no Kubernetes | [Amostras](evidencias/replicas.txt). O trecho acelerado mostra o comando `kubectl get deployment --watch`. Confira o horário UTC e a coluna READY |
| 02:14 | Consultar o Loki no Grafana Explore | [Eventos](evidencias/loki.json). Localize o cadastro e a confirmação pelo mesmo número de pedido |
| 02:34 | Inspecionar o documento | [MongoDB](evidencias/mongo.txt). O catálogo valida a licença no PostgreSQL antes de persistir a avaliação |
| 02:56 | Editar a nota de 5 para 4 | A contagem continua em um. Compare [TTL](evidencias/redis.txt) e [acertos e falhas de cache](evidencias/cache.json) |
| 03:19 | Ler o Grafana durante o tráfego | Opção A. O painel atualiza a cada 5 segundos e mostra total, vazão, erros e p95 |
| 03:41 | Comparar códigos, rotas e cache | [Prometheus](evidencias/contagem.json). O 403 do catálogo chega à API. O 401 emitido no Kong fica na borda |
| 04:02 | Reproduzir o teste | [Guia central](../README.md) e [resultados](evidencias/) |

## Repetição em ambiente de laboratório

1. Siga o [guia](../README.md) para subir o Kind com a função. Abra o painel do Grafana e o Explore com a fonte Loki.
2. Em um terminal, rode `kubectl -n fcg get deployment notifications-function --watch`. Em outro, execute os comandos abaixo na raiz da orquestração, com Bash e Node.js 22 ou posterior. Use um ambiente de teste descartável.

```bash
curl -sS -o /dev/null -w 'HTTP %{http_code}\n' http://127.0.0.1:8000/api/games
curl -sS -o /dev/null -w 'HTTP %{http_code}\n' http://127.0.0.1:8000/api/users/me
TRAFEGO=1 MANTER_AVALIACAO=1 node scripts/fase3.mjs
```

3. No Explore, selecione os últimos 15 minutos e execute `{app="notifications-function"} |~ "UserCreated|PaymentProcessed|Pedido:"`. Para isolar a compra, use `{app="notifications-function"} |= "ID_DO_PEDIDO"` com o identificador exibido no terminal. A função processa eventos do RabbitMQ e simula o envio de e-mail.
4. Com o tráfego ativo, acompanhe o painel FCG das APIs. Observe primeiro a variação da contagem e depois os códigos por serviço. O [teste de integração](../.github/workflows/demonstracao.yml) automatiza o processo em ambiente novo. Cada repetição gera outros identificadores, horários e métricas.
