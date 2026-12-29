# Evidências da Fase 3

**21/12/2026** • [Execução nº 50824558568](https://github.com/Phsynnistro/fcg-orchestration/actions/runs/50824558568) • Kind em ambiente temporário • [Revisões exatas](revisoes.txt)

Os arquivos a seguir correspondem à compra de Pixel Quest usada na demonstração. Os horários são UTC. A execução usa dados sintéticos.

| Etapa | Registro observado | Fonte |
|---|---|---|
| Entrada única | Kong como NodePort. Users, Catalog e Payments como ClusterIP | [Serviços](services.txt) |
| Acesso | Perfil sem JWT 401 e autenticado 200. Tentativa de avaliação sem licença 403 | [Chamadas](fluxo.txt) |
| Compra | Pedido aprovado 01a2990f-d6e1-7900-b87f-388b43c8b40a. Recompra 409 | [Transação completa](http.json) |
| Escala | 0/0 às 14:44:14, 1/1 às 14:44:42 e 0/0 às 14:45:40 | [Configuração](keda.txt) e [amostras](replicas.txt) |
| Função | UserCreated e PaymentProcessed terminaram com sucesso. O identificador do pedido consta na confirmação | [Logs do Loki](loki.json) |
| Avaliação | Nota corrigida de 5 para 4. Um documento com duas tags e 3 horas jogadas | [MongoDB](mongo.txt) |
| Cache | TTL de 117 s no instante da inspeção. 40 acertos e 3 consultas sem valor para review-summary na amostra do Prometheus | [Redis](redis.txt) e [métricas](cache.json) |
| Observabilidade | Contadores brutos por serviço e código HTTP. Os painéis de período aplicam increase sobre uma janela e podem exibir outros valores | [Prometheus](contagem.json) |

## Como conferir esta execução

Execute `node scripts/conferir.cjs` na raiz da orquestração. O validador compara o pedido do catálogo com as consultas de pagamento e os logs do Loki. Durante a compra, o cliente também confere o jogo e o pedido na biblioteca. Os dois primeiros retornos em `fluxo.txt` são chamadas extras do curl. As requisições do cliente Node.js começam em `GET /api/games?pageSize=50`.

O mesmo fluxo do GitHub Actions verificou o contrato HTTP no Docker Compose e implantou o sistema no Kind. Em uma etapa separada, testou que um pagamento recusado não libera o jogo e que o cadastro de jogo retorna 403 para usuário comum e 201 para administrador. As revisões em [revisoes.txt](revisoes.txt) identificam o código executado nos repositórios de origem. O [registro de origem](../origem.md) relaciona essa execução à publicação de entrega.

O [roteiro](../roteiro-video.md) relaciona os horários do vídeo aos comandos e arquivos. Os quadros originais ficam temporariamente no artefato `evidencias-fcg`, em `gravacao/`. A gravação usa apenas dados de laboratório.

## Testes unitários locais

As quatro soluções foram compiladas em Release com o SDK .NET 10.0.401. O resultado abaixo foi extraído dos arquivos TRX de uma execução local, separada do teste em Kubernetes.

| Projeto | Aprovados | Falhas |
|---|---:|---:|
| fcg-catalog-api | 30 | 0 |
| fcg-notifications-function | 18 | 0 |
| fcg-payments-api | 10 | 0 |
| fcg-users-api | 20 | 0 |
| **Total** | **78** | **0** |

<details>
<summary>fcg-catalog-api • 30 testes</summary>

- `Fcg.Catalog.UnitTests.ContractTests.Evento_MantemIdentidadeDoContrato(type: typeof(Fcg.Contracts.Events.OrderPlacedEvent), entityName: "fcg.order-placed", requiredProperties: ["OrderId", "UserId", "GameId", "Price"])`
- `Fcg.Catalog.UnitTests.ContractTests.Evento_MantemIdentidadeDoContrato(type: typeof(Fcg.Contracts.Events.PaymentProcessedEvent), entityName: "fcg.payment-processed", requiredProperties: ["OrderId", "UserId", "GameId", "Status"])`
- `Fcg.Catalog.UnitTests.ContractTests.PaymentStatus_ValoresSaoEstaveis`
- `Fcg.Catalog.UnitTests.DistributedCatalogCacheTests.AreaOf_UsaSoOPrefixo_ParaManterCardinalidadeBaixa(key: "game:0199abc", expected: "game")`
- `Fcg.Catalog.UnitTests.DistributedCatalogCacheTests.AreaOf_UsaSoOPrefixo_ParaManterCardinalidadeBaixa(key: "games-list:v1:abc", expected: "games-list")`
- `Fcg.Catalog.UnitTests.DistributedCatalogCacheTests.AreaOf_UsaSoOPrefixo_ParaManterCardinalidadeBaixa(key: "semarea", expected: "semarea")`
- `Fcg.Catalog.UnitTests.DistributedCatalogCacheTests.BumpVersion_MudaAVersaoDoGrupo`
- `Fcg.Catalog.UnitTests.DistributedCatalogCacheTests.GetOrCreate_ResultadoNulo_NaoEhCacheado`
- `Fcg.Catalog.UnitTests.DistributedCatalogCacheTests.GetOrCreate_SegundaLeitura_NaoExecutaFactory`
- `Fcg.Catalog.UnitTests.DistributedCatalogCacheTests.HashFilters_NormalizaCaixaEEspacos`
- `Fcg.Catalog.UnitTests.DistributedCatalogCacheTests.RedisForaDoAr_DegradaParaOBancoSemLancarExcecao`
- `Fcg.Catalog.UnitTests.DistributedCatalogCacheTests.Remove_ForcaNovaLeituraDoBanco`
- `Fcg.Catalog.UnitTests.GameReviewTests.Create_MaisTagsQueOLimite_LancaDomainException`
- `Fcg.Catalog.UnitTests.GameReviewTests.Create_NormalizaComentarioTagsENomeVazio`
- `Fcg.Catalog.UnitTests.GameReviewTests.Create_NotaForaDaFaixa_LancaDomainException(rating: 0)`
- `Fcg.Catalog.UnitTests.GameReviewTests.Create_NotaForaDaFaixa_LancaDomainException(rating: 6)`
- `Fcg.Catalog.UnitTests.GameReviewTests.Edit_MantemIdentidadeEMarcaAtualizacao`
- `Fcg.Catalog.UnitTests.GameReviewTests.Summarize_CalculaMediaEPreencheNotasSemAvaliacao`
- `Fcg.Catalog.UnitTests.GameReviewTests.Summarize_SemAvaliacoes_MediaZero`
- `Fcg.Catalog.UnitTests.GameReviewTests.Validate_AcumulaTodosOsErrosDeEntrada`
- `Fcg.Catalog.UnitTests.GameTests.Create_ArredondaPrecoEFicaAtivo`
- `Fcg.Catalog.UnitTests.GameTests.Create_PrecoForaDaFaixa_LancaDomainException(price: -0.01)`
- `Fcg.Catalog.UnitTests.GameTests.Create_PrecoForaDaFaixa_LancaDomainException(price: 10000)`
- `Fcg.Catalog.UnitTests.GameTests.Deactivate_EhIdempotente`
- `Fcg.Catalog.UnitTests.OrderTests.Approve_PedidoPending_MudaParaApproved`
- `Fcg.Catalog.UnitTests.OrderTests.LibraryItem_SoPodeSerConcedidoParaPedidoAprovado`
- `Fcg.Catalog.UnitTests.OrderTests.Place_CriaPedidoPendingComSnapshotDoPreco`
- `Fcg.Catalog.UnitTests.OrderTests.Place_JogoInativo_LancaDomainException`
- `Fcg.Catalog.UnitTests.OrderTests.Reject_SemMotivo_UsaMotivoPadrao`
- `Fcg.Catalog.UnitTests.OrderTests.Transicao_DePedidoJaProcessado_LancaDomainException`

</details>

<details>
<summary>fcg-notifications-function • 18 testes</summary>

- `Fcg.Notifications.Function.UnitTests.ContractTests.Evento_MantemAIdentidadeUsadaPeloMassTransit(type: typeof(Fcg.Contracts.Events.PaymentProcessedEvent), urn: "urn:message:Fcg.Contracts.Events:PaymentProcessedE"···)`
- `Fcg.Notifications.Function.UnitTests.ContractTests.Evento_MantemAIdentidadeUsadaPeloMassTransit(type: typeof(Fcg.Contracts.Events.UserCreatedEvent), urn: "urn:message:Fcg.Contracts.Events:UserCreatedEvent")`
- `Fcg.Notifications.Function.UnitTests.EmailTemplatesTests.Confirmacao_FormataValorNoPadraoBrasileiro(price: "0", expected: "R$ 0,00")`
- `Fcg.Notifications.Function.UnitTests.EmailTemplatesTests.Confirmacao_FormataValorNoPadraoBrasileiro(price: "1234.5", expected: "R$ 1.234,50")`
- `Fcg.Notifications.Function.UnitTests.EmailTemplatesTests.Confirmacao_FormataValorNoPadraoBrasileiro(price: "59.9", expected: "R$ 59,90")`
- `Fcg.Notifications.Function.UnitTests.MassTransitEnvelopeReaderTests.CorpoInvalido_LancaInvalidMessage(body: "isto não é json")`
- `Fcg.Notifications.Function.UnitTests.MassTransitEnvelopeReaderTests.CorpoInvalido_LancaInvalidMessage(body: "{\"messageType\":[\"urn:message:Fcg.Contracts.Even"···)`
- `Fcg.Notifications.Function.UnitTests.MassTransitEnvelopeReaderTests.CorpoInvalido_LancaInvalidMessage(body: "{}")`
- `Fcg.Notifications.Function.UnitTests.MassTransitEnvelopeReaderTests.EnvelopeReal_ExpoeOContextoW3CDoPublicador`
- `Fcg.Notifications.Function.UnitTests.MassTransitEnvelopeReaderTests.PaymentProcessed_EnvelopeReal_LeDecimalSerializadoComoTextoEEnumComoTexto`
- `Fcg.Notifications.Function.UnitTests.MassTransitEnvelopeReaderTests.TipoDeMensagemDiferente_LancaInvalidMessage`
- `Fcg.Notifications.Function.UnitTests.MassTransitEnvelopeReaderTests.UserCreated_EnvelopeReal_DesserializaOEvento`
- `Fcg.Notifications.Function.UnitTests.NotificationServiceTests.PagamentoAprovado_EnviaConfirmacao`
- `Fcg.Notifications.Function.UnitTests.NotificationServiceTests.PagamentoRecusado_NaoEnviaEmail`
- `Fcg.Notifications.Function.UnitTests.NotificationServiceTests.UsuarioCriado_EnviaBoasVindasParaOEmailDoUsuario`
- `Fcg.Notifications.Function.UnitTests.NotificationsTelemetryTests.ComTraceParent_SpanContinuaOTraceDoPublicador`
- `Fcg.Notifications.Function.UnitTests.NotificationsTelemetryTests.SemTraceParentValido_AbreUmTraceNovo(traceParent: "lixo")`
- `Fcg.Notifications.Function.UnitTests.NotificationsTelemetryTests.SemTraceParentValido_AbreUmTraceNovo(traceParent: null)`

</details>

<details>
<summary>fcg-payments-api • 10 testes</summary>

- `Fcg.Payments.UnitTests.ContractTests.Evento_MantemIdentidadeDoContrato(type: typeof(Fcg.Contracts.Events.OrderPlacedEvent), entityName: "fcg.order-placed", requiredProperties: ["OrderId", "UserId", "GameId", "Price"])`
- `Fcg.Payments.UnitTests.ContractTests.Evento_MantemIdentidadeDoContrato(type: typeof(Fcg.Contracts.Events.PaymentProcessedEvent), entityName: "fcg.payment-processed", requiredProperties: ["OrderId", "UserId", "GameId", "Status"])`
- `Fcg.Payments.UnitTests.ContractTests.PaymentStatus_ValoresSaoEstaveis`
- `Fcg.Payments.UnitTests.PaymentTests.Record_Aprovado_NaoTemMotivo`
- `Fcg.Payments.UnitTests.PaymentTests.Record_Recusado_SemMotivo_UsaPadrao`
- `Fcg.Payments.UnitTests.PaymentTests.Record_SemPedido_LancaDomainException`
- `Fcg.Payments.UnitTests.SimulatedPaymentGatewayTests.ChargeAsync_AcimaDoLimite_RecusaComMotivo`
- `Fcg.Payments.UnitTests.SimulatedPaymentGatewayTests.ChargeAsync_DentroDoLimite_Aprova(amount: 0)`
- `Fcg.Payments.UnitTests.SimulatedPaymentGatewayTests.ChargeAsync_DentroDoLimite_Aprova(amount: 149.90000000000001)`
- `Fcg.Payments.UnitTests.SimulatedPaymentGatewayTests.ChargeAsync_DentroDoLimite_Aprova(amount: 300)`

</details>

<details>
<summary>fcg-users-api • 20 testes</summary>

- `Fcg.Users.UnitTests.ContractTests.UserCreatedEvent_MantemIdentidadeDoContrato`
- `Fcg.Users.UnitTests.ForwardedHeadersTests.CidrInvalido_FalhaNaPartida`
- `Fcg.Users.UnitTests.ForwardedHeadersTests.ClienteForjandoXForwardedFor_NaoEscapaDoLimite`
- `Fcg.Users.UnitTests.ForwardedHeadersTests.ConexaoDeRedeNaoConfiavel_IgnoraOCabecalho`
- `Fcg.Users.UnitTests.ForwardedHeadersTests.RequisicaoVindaDoGateway_UsaIpRealDoCliente`
- `Fcg.Users.UnitTests.ForwardedHeadersTests.SemRedesConfiguradas_NaoConfiaNoPodDoGateway`
- `Fcg.Users.UnitTests.PasswordPolicyTests.Validate_SenhaForte_NaoRetornaErros(password: "[dado de teste omitido]")`
- `Fcg.Users.UnitTests.PasswordPolicyTests.Validate_SenhaForte_NaoRetornaErros(password: "[dado de teste omitido]")`
- `Fcg.Users.UnitTests.PasswordPolicyTests.Validate_SenhaForte_NaoRetornaErros(password: "[dado de teste omitido]")`
- `Fcg.Users.UnitTests.PasswordPolicyTests.Validate_SenhaFraca_RetornaErroEspecifico(password: "[dado de teste omitido]", expectedFragment: "obrigatória")`
- `Fcg.Users.UnitTests.PasswordPolicyTests.Validate_SenhaFraca_RetornaErroEspecifico(password: "[dado de teste omitido]", expectedFragment: "letra")`
- `Fcg.Users.UnitTests.PasswordPolicyTests.Validate_SenhaFraca_RetornaErroEspecifico(password: "[dado de teste omitido]", expectedFragment: "mínimo")`
- `Fcg.Users.UnitTests.PasswordPolicyTests.Validate_SenhaFraca_RetornaErroEspecifico(password: "[dado de teste omitido]", expectedFragment: "especial")`
- `Fcg.Users.UnitTests.PasswordPolicyTests.Validate_SenhaFraca_RetornaErroEspecifico(password: "[dado de teste omitido]", expectedFragment: "número")`
- `Fcg.Users.UnitTests.UserTests.Create_EmailInvalido_LancaDomainException(email: "")`
- `Fcg.Users.UnitTests.UserTests.Create_EmailInvalido_LancaDomainException(email: "a@b")`
- `Fcg.Users.UnitTests.UserTests.Create_EmailInvalido_LancaDomainException(email: "sem-arroba.com")`
- `Fcg.Users.UnitTests.UserTests.Create_GeraIdsOrdenaveisPorTempo`
- `Fcg.Users.UnitTests.UserTests.Create_NomeVazio_LancaDomainException`
- `Fcg.Users.UnitTests.UserTests.Create_NormalizaEmailENome`

</details>
