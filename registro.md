
## Etapa 1 — Diagnóstico (`diagnostico.js`)

**O que observei na primeira execução:** rodei `node diagnostico.js` com o `catch` vazio e o terminal não mostrou nada. Não apareceu resultado nem mensagem de erro, e o programa terminou normalmente (código de saída 0).

**Investigação:** coloquei `console.error(erro)` dentro do `catch` e rodei de novo. Apareceu:

```
TypeError: valor.toFixed is not a function
    at exibirNumero (diagnostico.js:9:16)
```

A primeira linha da pilha de erro aponta para o `return valor.toFixed(0);` dentro de `exibirNumero`.

**Hipótese pedida à IA:** enviei o código e a mensagem do terminal. A IA sugeriu que o valor chegava como texto, e não como número, e que `toFixed` só existe em números.

**Conferência da hipótese:** adicionei `console.log(typeof valor)` antes do `return` e comparei as duas chamadas:

| Chamada | `typeof valor` | Resultado |
|---|---|---|
| `exibirNumero("5")` | `string` | `TypeError` |
| `exibirNumero(5)` | `number` | `5` |

**Causa do erro:** a quantidade chegou como texto (`"5"`). `toFixed` é um método de `Number` e não existe em `String`. Por isso o JavaScript lançou um `TypeError`.

**Por que a primeira execução ficou silenciosa (efeito do catch vazio):** o `try` capturou o erro e o desviou para o `catch`, mas o `catch` não fazia nada com ele. O erro foi "engolido": o programa não quebrou e também não avisou nada. Um `catch` vazio esconde falhas e dificulta encontrar o problema.

## Etapa 2 — Implementação (`estoque.js`)

Criei `podeAtenderPedido(estoque, pedido)` e `estoqueAposVenda(estoque, pedido)`. As duas usam as mesmas regras de entrada:
- `estoque` precisa ser um inteiro ≥ 0;
- `pedido` precisa ser um inteiro > 0;
- se alguma entrada for inválida, a função retorna `"Quantidade inválida"`.

Usei `Number.isInteger`, que rejeita texto (`"5"`) e números decimais (`2.5`).

Saídas da primeira versão (todas iguais ao esperado no enunciado):

```
podeAtenderPedido(10, 4)    // true
podeAtenderPedido(3, 4)     // false
podeAtenderPedido("10", 4)  // "Quantidade inválida"
estoqueAposVenda(10, 4)     // 6
estoqueAposVenda(3, 4)      // "Estoque insuficiente"
estoqueAposVenda(5, 4)      // 1
```

## Etapa 3 — Refatoração: validação extraída

A mesma validação estava repetida nas duas funções. Extraí essa validação para uma função auxiliar:

```js
function dadosValidos(estoque, pedido) {
  return (
    Number.isInteger(estoque) &&
    estoque >= 0 &&
    Number.isInteger(pedido) &&
    pedido > 0
  );
}
```

As duas funções agora começam com `if (!dadosValidos(estoque, pedido)) return "Quantidade inválida";`. Rodei os mesmos testes depois da mudança e as saídas ficaram idênticas às da primeira versão.

## Etapa 4 — Nova regra: estoque mínimo de 2 unidades

Primeiro escrevi o teste da regra nova e só depois alterei a função. Mantive a versão antiga como `estoqueAposVendaV1` para comparar.

| Chamada | Antes | Depois |
|---|---|---|
| `estoqueAposVenda(5, 4)` | `1` | `"Estoque mínimo atingido"` |
| `estoqueAposVenda(5, 3)` | `2` | `2` |
| `estoqueAposVenda(3, 4)` | `"Estoque insuficiente"` | `"Estoque insuficiente"` |

A função nova faz as verificações nesta ordem: valida as entradas, depois verifica se há unidades para o pedido ("Estoque insuficiente") e por fim checa se o saldo é menor que 2 ("Estoque mínimo atingido"). `podeAtenderPedido` não mudou e continua verificando apenas se há unidades para o pedido.

## Etapa 5 — Testes

Rodei `node estoque.js`: **19 testes, 19 passaram, 0 falharam**. Os testes cobrem as duas funções e incluem os casos obrigatórios:
- entrada inválida: `podeAtenderPedido("10", 4)`, `podeAtenderPedido(10, 0)`, `estoqueAposVenda(-1, 2)`;
- pedido maior que o estoque: `podeAtenderPedido(3, 4)`, `estoqueAposVenda(3, 4)`;
- saldo de 1 unidade: `estoqueAposVenda(5, 4)` → `"Estoque mínimo atingido"`;
- saldo de 2 unidades: `estoqueAposVenda(5, 3)` → `2`.

Cada teste mostra a entrada, o valor esperado, o valor obtido e se passou ou falhou.

## Sugestão da IA e como avaliei

**Sugestão:** a IA sugeriu testar um pedido com número decimal, `estoqueAposVenda(10, 2.5)`, porque não faz sentido vender meia unidade.

**Resultado esperado (calculado por mim antes de rodar):** `Number.isInteger(2.5)` é `false`, então `dadosValidos` retorna `false` e a função deve retornar `"Quantidade inválida"`.

**Evidência:** executei o teste e o valor obtido foi `"Quantidade inválida"`, igual ao esperado (PASSOU). Conferi a regra também no enunciado: o slide 6 diz que `Number.isInteger(2.5)` retorna `false`. A sugestão era válida e o teste ficou no arquivo.
