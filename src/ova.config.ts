export type OvaConfig = {
  numero: number
  slug: string
  titulo: string
  tituloCurto: string
  subtitulo: string
  disciplina: string
  disciplinasVinculadas: string[]
  descricao: string
  objetivos: string[]
  publico: string
  categoria: string
  autor: {
    nome: string
    cargo: string
    instituicao: string
    campus: string
  }
  ano: number
  licencaConteudo: string
  licencaCodigo: string
  repoUrl: string
}

export const ovaConfig: OvaConfig = {
  numero: 3,
  slug: "ova-03-teste-de-mesa",
  titulo: "Simulador de Teste de Mesa Interativo",
  tituloCurto: "Teste de Mesa",
  subtitulo: "Acompanhe o código linha a linha e preencha os valores das variáveis.",
  disciplina: "Algoritmos e Lógica de Programação",
  disciplinasVinculadas: ["Algoritmos e Lógica de Programação", "Programação"],
  descricao:
    "Simulador que exibe um código simples à esquerda e a tabela de variáveis à direita. O estudante avança passo a passo e digita o valor de cada variável, recebendo validação imediata.",
  objetivos: [
    "Executar manualmente um algoritmo, compreendendo o efeito de cada linha.",
    "Registrar a evolução do estado das variáveis durante a execução.",
    "Prever a saída de um programa sem executá-lo no computador.",
    "Identificar erros de atribuição e de atualização de variáveis.",
  ],
  publico: 'Estudantes de 14 a 17 anos (Ensino Médio Técnico)',
  categoria: 'Produção Didático-Tecnológica / Objeto Virtual de Aprendizagem (OVA)',
  autor: {
    nome: "Douglas Barbosa Sousa",
    cargo: "Docente EBTT",
    instituicao: "Instituto Federal do Paraná (IFPR)",
    campus: "Campus Assis Chateaubriand",
  },
  ano: 2026,
  licencaConteudo: 'Creative Commons CC BY-NC-SA 4.0',
  licencaCodigo: 'MIT',
  repoUrl: "https://github.com/douglasou-prof/ova-03-teste-de-mesa",
}
