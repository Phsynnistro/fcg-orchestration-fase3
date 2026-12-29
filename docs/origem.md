# Origem do código e das evidências

A edição de entrega mantém os cinco componentes em repositórios separados. Cada histórico começa com a importação dos arquivos de uma revisão identificada abaixo. A lista de contribuidores desta edição reflete as publicações feitas aqui. Os históricos originais preservam as atribuições anteriores, inclusive os registros de assistência de IA com Claude. A preparação da entrega, os testes e a documentação também tiveram apoio do Codex.

| Componente | Edição da Fase 3 | Revisão de origem | Autoria e coautoria |
|---|---|---|---|
| fcg-catalog-api | [Código](https://github.com/Phsynnistro/fcg-catalog-api-fase3/tree/entrega-fase3-fiap) | [12a6b0b8](https://github.com/Phsynnistro/fcg-catalog-api/tree/12a6b0b8628928e29f7bdf3bf78a1101cf266957) | [Histórico](https://github.com/Phsynnistro/fcg-catalog-api/commits/12a6b0b8628928e29f7bdf3bf78a1101cf266957) |
| fcg-notifications-function | [Código](https://github.com/Phsynnistro/fcg-notifications-function-fase3/tree/entrega-fase3-fiap) | [c313d7bc](https://github.com/Phsynnistro/fcg-notifications-function/tree/c313d7bc79b1f8b3030d3c73438c32d4d86b2f4f) | [Histórico](https://github.com/Phsynnistro/fcg-notifications-function/commits/c313d7bc79b1f8b3030d3c73438c32d4d86b2f4f) |
| fcg-orchestration | [Código](https://github.com/Phsynnistro/fcg-orchestration-fase3/tree/entrega-fase3-fiap) | [ae1f7246](https://github.com/Phsynnistro/fcg-orchestration/tree/ae1f72463760ce55a13d7ef830313626ce3b63c4) | [Histórico](https://github.com/Phsynnistro/fcg-orchestration/commits/ae1f72463760ce55a13d7ef830313626ce3b63c4) |
| fcg-payments-api | [Código](https://github.com/Phsynnistro/fcg-payments-api-fase3/tree/entrega-fase3-fiap) | [e221e0cb](https://github.com/Phsynnistro/fcg-payments-api/tree/e221e0cb3632317b527e082e56a0a6ec948844dd) | [Histórico](https://github.com/Phsynnistro/fcg-payments-api/commits/e221e0cb3632317b527e082e56a0a6ec948844dd) |
| fcg-users-api | [Código](https://github.com/Phsynnistro/fcg-users-api-fase3/tree/entrega-fase3-fiap) | [34f1a629](https://github.com/Phsynnistro/fcg-users-api/tree/34f1a629cd334483957a2e91ee43e7514a45c994) | [Histórico](https://github.com/Phsynnistro/fcg-users-api/commits/34f1a629cd334483957a2e91ee43e7514a45c994) |

## Reprodução da compra

O vídeo e os [registros de referência](evidencias/) documentam a [execução de 21 de dezembro de 2026](https://github.com/Phsynnistro/fcg-orchestration/actions/runs/50824558568) no ambiente original. O arquivo [revisoes.txt](evidencias/revisoes.txt) informa as versões usadas no teste. A revisão posterior da orquestração incorporou o roteiro e as evidências.

Nesta edição, os links, as anotações de origem e os scripts de clonagem apontam para os repositórios com sufixo `-fase3`. Os diretórios locais preservam os nomes esperados pelo Docker Compose e pelos scripts do Kubernetes. As verificações automáticas também usam a branch de entrega. Uma [nova execução](https://github.com/Phsynnistro/fcg-orchestration-fase3/actions/workflows/demonstracao.yml) cria um ambiente temporário com outro pedido e medições próprias. O roteiro segue os dados da compra gravada.
