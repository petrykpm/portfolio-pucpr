const {
  saudacao,
  calcularIdade,
  formatarNome,
  eEmailValido,
  somarArray,
  contarPalavras,
} = require("./utils");

test("saudacao retorna mensagem com nome", () => {
  expect(saudacao("Petryk")).toBe("Olá, Petryk!");
});

test("saudacao retorna mensagem padrão sem nome", () => {
  expect(saudacao("")).toBe("Olá, visitante!");
});

test("calcularIdade retorna idade correta", () => {
  const anoAtual = new Date().getFullYear();
  expect(calcularIdade(2000)).toBe(anoAtual - 2000);
});

test("formatarNome capitaliza corretamente", () => {
  expect(formatarNome("petryk pereira")).toBe("Petryk Pereira");
});

test("eEmailValido retorna true para email válido", () => {
  expect(eEmailValido("petryk@email.com")).toBe(true);
});

test("eEmailValido retorna false para email inválido", () => {
  expect(eEmailValido("emailinvalido")).toBe(false);
});

test("somarArray retorna soma correta", () => {
  expect(somarArray([1, 2, 3, 4])).toBe(10);
});

test("contarPalavras conta palavras corretamente", () => {
  expect(contarPalavras("olá mundo teste")).toBe(3);
});
