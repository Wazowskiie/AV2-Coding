
// validação
function dadosValidos(estoque, pedido) {
  return (
    Number.isInteger(estoque) &&
    estoque >= 0 &&
    Number.isInteger(pedido) &&
    pedido > 0
  );
}

// principais funções
function podeAtenderPedido(estoque, pedido) {
  if (!dadosValidos(estoque, pedido)) {
    return "Quantidade inválida";
  }
  return pedido <= estoque;
}

// primeira versão
function estoqueAposVendaV1(estoque, pedido) {
  if (!dadosValidos(estoque, pedido)) {
    return "Quantidade inválida";
  }
  if (pedido > estoque) {
    return "Estoque insuficiente";
  }
  return estoque - pedido;
}

// nova regra
const ESTOQUE_MINIMO = 2;

function estoqueAposVenda(estoque, pedido) {
  if (!dadosValidos(estoque, pedido)) {
    return "Quantidade inválida";
  }
  if (pedido > estoque) {
    return "Estoque insuficiente";
  }
  const saldo = estoque - pedido;
  if (saldo < ESTOQUE_MINIMO) {
    return "Estoque mínimo atingido";
  }
  return saldo;
}

//testes
let passou = 0;
let falhou = 0;

function testar(descricao, obtido, esperado) {
  console.log(descricao);
  console.log("  Esperado:", esperado);
  console.log("  Obtido:  ", obtido);
  if (obtido === esperado) {
    console.log("  PASSOU\n");
    passou++;
  } else {
    console.log("  FALHOU\n");
    falhou++;
  }
}

console.log("===== Teste da regra nova: antes x depois =====\n");
testar("ANTES  estoqueAposVendaV1(5, 4)", estoqueAposVendaV1(5, 4), 1);
testar("DEPOIS estoqueAposVenda(5, 4)", estoqueAposVenda(5, 4), "Estoque mínimo atingido");
testar("ANTES  estoqueAposVendaV1(5, 3)", estoqueAposVendaV1(5, 3), 2);
testar("DEPOIS estoqueAposVenda(5, 3)", estoqueAposVenda(5, 3), 2);
testar("ANTES  estoqueAposVendaV1(3, 4)", estoqueAposVendaV1(3, 4), "Estoque insuficiente");
testar("DEPOIS estoqueAposVenda(3, 4)", estoqueAposVenda(3, 4), "Estoque insuficiente");

console.log("===== podeAtenderPedido =====\n");
testar("podeAtenderPedido(10, 4)", podeAtenderPedido(10, 4), true);
testar("podeAtenderPedido(3, 4) — pedido maior que o estoque", podeAtenderPedido(3, 4), false);
testar('podeAtenderPedido("10", 4) — entrada inválida (texto)', podeAtenderPedido("10", 4), "Quantidade inválida");
testar("podeAtenderPedido(5, 5) — pedido igual ao estoque", podeAtenderPedido(5, 5), true);
testar("podeAtenderPedido(0, 1) — estoque zerado", podeAtenderPedido(0, 1), false);
testar("podeAtenderPedido(10, 0) — pedido zero é inválido", podeAtenderPedido(10, 0), "Quantidade inválida");

console.log("===== estoqueAposVenda (regra nova) =====\n");
testar("estoqueAposVenda(10, 4) — saldo normal", estoqueAposVenda(10, 4), 6);
testar("estoqueAposVenda(3, 4) — pedido maior que o estoque", estoqueAposVenda(3, 4), "Estoque insuficiente");
testar("estoqueAposVenda(5, 4) — saldo de 1 unidade", estoqueAposVenda(5, 4), "Estoque mínimo atingido");
testar("estoqueAposVenda(5, 3) — saldo de 2 unidades", estoqueAposVenda(5, 3), 2);
testar("estoqueAposVenda(-1, 2) — estoque negativo", estoqueAposVenda(-1, 2), "Quantidade inválida");
testar("estoqueAposVenda(4, 4) — saldo zero", estoqueAposVenda(4, 4), "Estoque mínimo atingido");

console.log("===== Caso sugerido pela IA =====\n");

testar("estoqueAposVenda(10, 2.5) — pedido decimal", estoqueAposVenda(10, 2.5), "Quantidade inválida");

console.log(`===== Resumo: ${passou} passaram, ${falhou} falharam =====`);