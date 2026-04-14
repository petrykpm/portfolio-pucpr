function saudacao(nome) {
  if (!nome) return "Olá, visitante!";
  return `Olá, ${nome}!`;
}

function calcularIdade(anoNascimento) {
  const anoAtual = new Date().getFullYear();
  return anoAtual - anoNascimento;
}

function formatarNome(nome) {
  if (!nome) return "";
  return nome.trim().toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());
}

function eEmailValido(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function somarArray(arr) {
  if (!Array.isArray(arr)) return 0;
  return arr.reduce((acc, val) => acc + val, 0);
}

function contarPalavras(texto) {
  if (!texto || texto.trim() === "") return 0;
  return texto.trim().split(/\s+/).length;
}

module.exports = {
  saudacao,
  calcularIdade,
  formatarNome,
  eEmailValido,
  somarArray,
  contarPalavras,
};
