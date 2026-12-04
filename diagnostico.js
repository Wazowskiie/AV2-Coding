function exibirNumero(valor) {
  console.log("typeof valor:", typeof valor);
  return valor.toFixed(0);
}

console.log('--- Chamada com "5" (texto) ---');
try {
  console.log(exibirNumero("5"));
} catch (erro) {
  console.error(erro);
}

console.log("\n--- Chamada com 5 (número) ---");
try {
  console.log(exibirNumero(5));
} catch (erro) {
  console.error(erro);
}