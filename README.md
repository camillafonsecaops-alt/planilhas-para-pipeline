# De planilhas a pipeline: onde o tempo se perde e como provar que melhorou

> Estudo de caso com cenário e dados fictícios, sobre um tipo de projeto que já conduzi. O único número real é o da seção "Resultado na vida real", sem identificar a empresa. Código escrito com apoio de IA.

## Em um minuto

Uma operação controla o fechamento em várias planilhas. Todo mundo está ocupado e o prazo não cai. O pedido natural é "fazer mais rápido". Os dados dizem outra coisa:

- **De cada 100 horas de prazo, 16 são de trabalho.** As outras 84 são de fila.
- Dobrar a velocidade da execução economizaria cerca de **2 horas** por pedido. Cortar pela metade a espera da conferência economizaria cerca de **9**.
- Pedido que volta para correção leva **23,5 horas a mais**, e isso acontece em 30% deles.

Neste cenário, o ganho maior não está no ritmo das pessoas. Está na passagem de uma para a outra.

![Espera por etapa](imagens/espera.svg)

## Resultado na vida real

Em uma operação em que implantei esse tipo de mudança, o fechamento de uma área passou de **cerca de 3 dias para 1 dia útil**, depois de configurar o pipeline de operações no HubSpot. Os números do restante desta página são fictícios e não vêm desse projeto.

## O que mudar

O registro mostra **onde** o tempo para, não **por quê**. As causas abaixo fazem parte do cenário. Em um projeto real, cada uma é confirmada com quem executa antes de mudar qualquer coisa.

```mermaid
flowchart LR
  E1[Entrada] --> E2[Triagem] --> E3[Preparação] --> E4[Execução] --> E5[Conferência] --> E6[Fechamento]
  E2 -. faltou dado .-> E1
  E5 -. divergência .-> E4
```

| Causa a confirmar | Mudança | Onde fica |
|---|---|---|
| Conferência em lote, no fim do dia | Conferir por ordem de chegada, com limite de itens parados | Alerta do pipeline quando a fila passa do limite |
| Entrada incompleta, que volta depois | Campos mínimos para sair da entrada | Regra de etapa |
| Ninguém sabe de quem é a vez | Um responsável por etapa, trocado na mudança | Automação nativa |
| Mesmo dado digitado em cada planilha | Um registro só, do início ao fim | Pipeline único |

Repare no que **não** está na lista: nenhum formulário a mais para o time preencher.

## Como provar que melhorou

"Caiu de 51 para 34 horas" convence, mas pode ser uma fase boa. O gráfico de controle responde se a diferença é maior que a variação de sempre.

![Gráfico de controle](imagens/controle.svg)

- **A semana 8 parecia uma crise** (56 horas) e estava dentro do normal. Mudar o processo por causa dela seria reagir a ruído.
- **A partir da semana 13 o prazo saiu do limite e ficou fora.** Aí, sim, o processo é outro.
- **Próximo passo:** recalcular os limites com o processo novo. Eles viram a referência para perceber se o prazo voltar a subir.

## O caminho, em DMAIC

| Fase | Pergunta | Entrega | Só avanço se |
|---|---|---|---|
| Definir | Que prazo incomoda e quem sente? | Meta e limites do projeto | Liderança e operação concordam com a meta |
| Medir | Onde o tempo está? | Registro de chegada, início e fim por etapa | Duas semanas de dado confiável |
| Analisar | Por que ele para ali? | Causa confirmada com quem executa | A causa explica os casos, não só um |
| Melhorar | O que muda? | Pipeline novo com um grupo piloto | Prazo do piloto fora do limite antigo |
| Controlar | Como não volta? | Gráfico semanal e dono do processo | Oito semanas estáveis |

## O que costuma dar errado

| Risco | Tratamento |
|---|---|
| Automatizar o processo ruim | Primeiro tirar a espera, depois automatizar |
| Planilha paralela | Desligar a antiga em data combinada, com cópia para consulta |
| Campo obrigatório demais | Só entra o campo que alguém usa para decidir |
| Time cansado de mudança | Começar pela dor de quem executa, não pelo relatório da liderança |

## Executar

```bash
npm run relatorio   # tempos por etapa, resumo, limites e gráficos
npm test            # 5 testes
```

Node.js 20 ou mais novo, sem dependências.

## Limites

- Horas corridas, não úteis. Em uso real, desconto noites e fins de semana.
- O antes e depois dos gráficos é ilustrativo.
- O gráfico de controle mostra que o processo mudou. Atribuir a mudança ao projeto exige conferir se nada mais mudou no período, como volume ou equipe.
