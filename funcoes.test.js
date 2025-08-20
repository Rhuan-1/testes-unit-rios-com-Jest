const {
  alunoAprovado,
  listaProfessores,
  validarEmail,
  calcularFaltas,
  verificarUsuarioLogado
} = require('./funcoes');

describe('Funções escolares', () => {
  test('alunoAprovado(8) → true', () => {
    expect(alunoAprovado(8)).toBe(true);
  });

  test('alunoAprovado(5) → false', () => {
    expect(alunoAprovado(5)).toBe(false);
  });

  test('listaProfessores() → deve conter "Joana"', () => {
    expect(listaProfessores()).toContain('Joana');
  });

  test("validarEmail('teste@email.com') → true", () => {
    expect(validarEmail('teste@email.com')).toBe(true);
  });

  test("validarEmail('teste.com') → false", () => {
    expect(validarEmail('teste.com')).toBe(false);
  });

  test("calcularFaltas(20, 5) → '25.00'", () => {
    expect(calcularFaltas(20, 5)).toBe('25.00');
  });

  test("verificarUsuarioLogado('admin') → true", () => {
    expect(verificarUsuarioLogado('admin')).toBe(true);
  });

  test("verificarUsuarioLogado('kaique') → false", () => {
    expect(verificarUsuarioLogado('kaique')).toBe(false);
  });
});
