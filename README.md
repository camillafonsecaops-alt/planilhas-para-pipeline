# De planilhas soltas a um pipeline operacional

> Estudo de caso genérico e anonimizado, com cenário ilustrativo. Sem nomes, números ou documentos de nenhuma empresa.

## Situação (AS IS)

Uma operação controla o fechamento em várias planilhas. Cada área atualiza a sua, a informação é digitada mais de uma vez, ninguém sabe o status sem perguntar e o prazo só aparece quando estoura.

## Desenho (TO BE)

```mermaid
flowchart LR
  E1[1. Entrada] --> E2[2. Triagem]
  E2 --> E3[3. Preparação]
  E3 --> E4[4. Execução]
  E4 --> E5[5. Conferência]
  E5 --> E6[6. Fechamento]
  E2 -. dados incompletos .-> E1
  E5 -. divergência .-> E4
```

| Etapa | Entra quando | Sai quando | Automação |
|---|---|---|---|
| Entrada | Pedido chega | Campos mínimos preenchidos | Criação do registro e do responsável |
| Triagem | Dados completos | Prioridade definida | Fila por prazo |
| Preparação | Prioridade definida | Insumos conferidos | Tarefas e lembretes |
| Execução | Insumos ok | Entrega feita | Alerta de prazo |
| Conferência | Entrega feita | Sem divergência | Retorno automático se reprovar |
| Fechamento | Aprovado | Encerrado | Comunicação e registro do tempo total |

## Como conduzo

1. Ouvir cada ponta: quem executa, a liderança e a gerência.
2. Levantar dores e medir o ponto de partida.
3. Desenhar AS IS e TO BE e acordar a regra de entrada e saída de cada etapa.
4. Aprovar o plano com os ganhos esperados.
5. Implantar em ondas, treinar e acompanhar.
6. Ajustar a solução à maturidade do time.

## Indicadores para provar o resultado

Tempo de fechamento, retrabalho, itens fora do prazo, digitação manual por pedido e adoção (registros atualizados no dia).

## Riscos

| Risco | Tratamento |
|---|---|
| Resistência à mudança | Envolver quem executa no desenho |
| Automatizar processo ruim | Simplificar antes de automatizar |
| Campo obrigatório demais | Pedir só o que alguém usa para decidir |
| Planilha paralela | Desligar a origem antiga com data combinada |

## Lição principal

Ferramenta não resolve adoção. O desenho precisa caber no momento do time, e o plano precisa reservar tempo para isso.
