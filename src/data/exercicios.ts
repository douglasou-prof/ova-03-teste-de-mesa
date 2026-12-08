export type Passo = {
  /** Linha em execução (1-based) ou null quando o programa termina. */
  linha: number | null
  descricao: string
  /** Estado esperado de cada variável já definida depois deste passo. */
  estado: Record<string, string>
  dica?: string
}

export type Exercicio = {
  id: string
  titulo: string
  resumo: string
  enunciado: string
  linhas: string[]
  variaveis: string[]
  passos: Passo[]
  saida: string
  explicacaoFinal: string
  dicaInicial: string
}

export const EXERCICIOS: Exercicio[] = [
  {
    id: 'soma-1-5',
    titulo: 'Soma de 1 até 5',
    resumo: 'Laço para com acumulador',
    enunciado:
      'O programa soma os números de 1 até 5 e mostra o resultado. Acompanhe cada volta do laço e anote o valor de i e de soma depois de cada linha.',
    linhas: [
      'algoritmo "Soma"',
      'var i, soma: inteiro',
      'inicio',
      '   soma <- 0',
      '   para i de 1 ate 5 faca',
      '      soma <- soma + i',
      '   fimpara',
      '   escreva(soma)',
      'fim',
    ],
    variaveis: ['i', 'soma'],
    dicaInicial:
      'No comando para, o contador i é atualizado ao voltar para a linha 5 (fim de cada volta). O acumulador soma só muda na linha 6.',
    passos: [
      {
        linha: 4,
        descricao: 'soma <- 0: o acumulador começa zerado, pronto para receber as somas.',
        estado: { soma: '0' },
        dica: 'A linha 4 é a primeira atribuição. Qual valor está sendo gravado em soma?',
      },
      {
        linha: 5,
        descricao: 'para i de 1 ate 5: i recebe 1 e o teste 1 <= 5 é verdadeiro, então o laço começa.',
        estado: { i: '1', soma: '0' },
        dica: 'O laço começa em 1. Qual é o primeiro valor de i?',
      },
      {
        linha: 6,
        descricao: 'soma <- soma + i → 0 + 1 = 1.',
        estado: { i: '1', soma: '1' },
        dica: 'Some o valor atual de soma com o valor atual de i.',
      },
      {
        linha: 7,
        descricao: 'fimpara: volta para a linha 5, i passa a 2 e o teste 2 <= 5 continua verdadeiro.',
        estado: { i: '2', soma: '1' },
        dica: 'O fim da volta incrementa i em 1. soma não muda nesta linha.',
      },
      {
        linha: 6,
        descricao: 'soma <- soma + i → 1 + 2 = 3.',
        estado: { i: '2', soma: '3' },
        dica: 'Agora soma vale 1 e i vale 2.',
      },
      {
        linha: 7,
        descricao: 'fimpara: i passa a 3 e o teste 3 <= 5 é verdadeiro.',
        estado: { i: '3', soma: '3' },
        dica: 'Só o contador i muda ao fim da volta.',
      },
      {
        linha: 6,
        descricao: 'soma <- soma + i → 3 + 3 = 6.',
        estado: { i: '3', soma: '6' },
        dica: 'Some 3 (soma) com 3 (i).',
      },
      {
        linha: 7,
        descricao: 'fimpara: i passa a 4 e o teste 4 <= 5 é verdadeiro.',
        estado: { i: '4', soma: '6' },
        dica: 'O contador avança de novo.',
      },
      {
        linha: 6,
        descricao: 'soma <- soma + i → 6 + 4 = 10.',
        estado: { i: '4', soma: '10' },
        dica: 'A soma parcial já passou de 10? Confira: 6 + 4.',
      },
      {
        linha: 7,
        descricao: 'fimpara: i passa a 5 e o teste 5 <= 5 é verdadeiro (última volta).',
        estado: { i: '5', soma: '10' },
        dica: 'Atenção: 5 ainda entra no laço, porque a condição é i <= 5.',
      },
      {
        linha: 6,
        descricao: 'soma <- soma + i → 10 + 5 = 15.',
        estado: { i: '5', soma: '15' },
        dica: 'Última soma do laço.',
      },
      {
        linha: 7,
        descricao: 'fimpara: i passa a 6. O teste 6 <= 5 é falso, então o laço termina.',
        estado: { i: '6', soma: '15' },
        dica: 'Depois da última volta, o contador ainda é incrementado antes do teste.',
      },
      {
        linha: 8,
        descricao: 'escreva(soma): o programa mostra 15 na tela.',
        estado: { i: '6', soma: '15' },
        dica: 'A linha 8 não altera nenhuma variável, só exibe o valor de soma.',
      },
      {
        linha: null,
        descricao: 'Fim do algoritmo: nenhuma variável muda.',
        estado: { i: '6', soma: '15' },
        dica: 'Confirme o estado final antes de ver a saída.',
      },
    ],
    saida: '15',
    explicacaoFinal:
      'A soma é 1 + 2 + 3 + 4 + 5 = 15. Note que i termina valendo 6: no para, o contador é incrementado uma última vez e só então o teste falha. O acumulador soma guarda o total parcial em cada volta — é isso que chamamos de estado das variáveis.',
  },
  {
    id: 'fatorial-5',
    titulo: 'Fatorial de 5',
    resumo: 'Laço para com produto acumulado',
    enunciado:
      'O programa calcula 5! (5 fatorial), que é 5 × 4 × 3 × 2 × 1. Acompanhe o produto acumulado fat a cada volta do laço.',
    linhas: [
      'algoritmo "Fatorial"',
      'var i, fat: inteiro',
      'inicio',
      '   fat <- 1',
      '   para i de 1 ate 5 faca',
      '      fat <- fat * i',
      '   fimpara',
      '   escreva(fat)',
      'fim',
    ],
    variaveis: ['i', 'fat'],
    dicaInicial:
      'Produto acumulado começa em 1, e não em 0: qualquer número multiplicado por 0 daria 0. Multiplique o fat atual pelo i atual em cada volta.',
    passos: [
      {
        linha: 4,
        descricao: 'fat <- 1: o acumulador de produto começa em 1.',
        estado: { fat: '1' },
        dica: 'Por que não começamos com 0? Qual valor é atribuído na linha 4?',
      },
      {
        linha: 5,
        descricao: 'para i de 1 ate 5: i recebe 1 e o teste 1 <= 5 é verdadeiro.',
        estado: { i: '1', fat: '1' },
        dica: 'Primeiro valor do contador.',
      },
      {
        linha: 6,
        descricao: 'fat <- fat * i → 1 × 1 = 1.',
        estado: { i: '1', fat: '1' },
        dica: 'Multiplique fat por i. 1 × 1 continua 1.',
      },
      {
        linha: 7,
        descricao: 'fimpara: i passa a 2 e o teste 2 <= 5 é verdadeiro.',
        estado: { i: '2', fat: '1' },
        dica: 'O contador avança; fat fica como está.',
      },
      {
        linha: 6,
        descricao: 'fat <- fat * i → 1 × 2 = 2.',
        estado: { i: '2', fat: '2' },
        dica: 'Agora multiplique 1 por 2.',
      },
      {
        linha: 7,
        descricao: 'fimpara: i passa a 3 e o teste 3 <= 5 é verdadeiro.',
        estado: { i: '3', fat: '2' },
        dica: 'Mais uma volta começa.',
      },
      {
        linha: 6,
        descricao: 'fat <- fat * i → 2 × 3 = 6.',
        estado: { i: '3', fat: '6' },
        dica: '2 × 3 = ?',
      },
      {
        linha: 7,
        descricao: 'fimpara: i passa a 4 e o teste 4 <= 5 é verdadeiro.',
        estado: { i: '4', fat: '6' },
        dica: 'Contador em 4.',
      },
      {
        linha: 6,
        descricao: 'fat <- fat * i → 6 × 4 = 24.',
        estado: { i: '4', fat: '24' },
        dica: '6 × 4 = ?',
      },
      {
        linha: 7,
        descricao: 'fimpara: i passa a 5 e o teste 5 <= 5 é verdadeiro (última volta).',
        estado: { i: '5', fat: '24' },
        dica: '5 ainda entra: a condição é <= 5.',
      },
      {
        linha: 6,
        descricao: 'fat <- fat * i → 24 × 5 = 120.',
        estado: { i: '5', fat: '120' },
        dica: '24 × 5 = ?',
      },
      {
        linha: 7,
        descricao: 'fimpara: i passa a 6. O teste 6 <= 5 é falso e o laço termina.',
        estado: { i: '6', fat: '120' },
        dica: 'O laço termina quando o teste fica falso.',
      },
      {
        linha: 8,
        descricao: 'escreva(fat): o programa mostra 120 na tela.',
        estado: { i: '6', fat: '120' },
        dica: 'A exibição não muda o valor guardado.',
      },
      {
        linha: null,
        descricao: 'Fim do algoritmo: 5! = 120.',
        estado: { i: '6', fat: '120' },
        dica: 'Confirme o estado final antes de ver a saída.',
      },
    ],
    saida: '120',
    explicacaoFinal:
      '5! = 5 × 4 × 3 × 2 × 1 = 120. Repare que a ordem das multiplicações não altera o resultado, mas cada volta multiplica o acumulado pelo novo i. Se fat começasse em 0, o resultado seria 0 para qualquer número — por isso o produto acumulado começa em 1.',
  },
  {
    id: 'media-tres-notas',
    titulo: 'Média de três notas',
    resumo: 'Laço enquanto com contador',
    enunciado:
      'O programa lê três notas, soma todas e divide pela quantidade lida. Considere que o usuário digita 7, depois 8 e depois 9, nessa ordem.',
    linhas: [
      'algoritmo "MediaNotas"',
      'var contador: inteiro',
      '    nota, soma, media: real',
      'inicio',
      '   soma <- 0',
      '   contador <- 0',
      '   enquanto contador < 3 faca',
      '      leia(nota)',
      '      soma <- soma + nota',
      '      contador <- contador + 1',
      '   fimenquanto',
      '   media <- soma / contador',
      '   escreva("Media: ", media)',
      'fim',
    ],
    variaveis: ['contador', 'nota', 'soma', 'media'],
    dicaInicial:
      'A condição do enquanto é testada antes de cada volta. Nas linhas 8, 9 e 10 acontecem, respectivamente, a leitura da nota, a soma e o incremento do contador.',
    passos: [
      {
        linha: 5,
        descricao: 'soma <- 0: o acumulador das notas começa zerado.',
        estado: { soma: '0' },
        dica: 'Primeira atribuição do programa. Qual variável recebe valor?',
      },
      {
        linha: 6,
        descricao: 'contador <- 0: ainda nenhuma nota foi lida.',
        estado: { contador: '0', soma: '0' },
        dica: 'O contador começa em 0 porque ainda não lemos nenhuma nota.',
      },
      {
        linha: 7,
        descricao: 'enquanto contador < 3: 0 < 3 é verdadeiro, então o laço começa.',
        estado: { contador: '0', soma: '0' },
        dica: 'Nenhuma variável muda nesta linha: ela só faz o teste.',
      },
      {
        linha: 8,
        descricao: 'leia(nota): o usuário digita 7, então nota recebe 7.',
        estado: { contador: '0', nota: '7', soma: '0' },
        dica: 'A primeira nota digitada é 7.',
      },
      {
        linha: 9,
        descricao: 'soma <- soma + nota → 0 + 7 = 7.',
        estado: { contador: '0', nota: '7', soma: '7' },
        dica: 'Some a nota lida ao acumulador.',
      },
      {
        linha: 10,
        descricao: 'contador <- contador + 1 → 0 + 1 = 1.',
        estado: { contador: '1', nota: '7', soma: '7' },
        dica: 'Uma nota já foi lida: o contador sobe para 1.',
      },
      {
        linha: 7,
        descricao: 'enquanto contador < 3: 1 < 3 é verdadeiro, segunda volta começa.',
        estado: { contador: '1', nota: '7', soma: '7' },
        dica: 'Só o teste acontece; os valores continuam iguais.',
      },
      {
        linha: 8,
        descricao: 'leia(nota): o usuário digita 8, então nota passa a 8.',
        estado: { contador: '1', nota: '8', soma: '7' },
        dica: 'A segunda nota é 8.',
      },
      {
        linha: 9,
        descricao: 'soma <- soma + nota → 7 + 8 = 15.',
        estado: { contador: '1', nota: '8', soma: '15' },
        dica: '7 + 8 = ?',
      },
      {
        linha: 10,
        descricao: 'contador <- contador + 1 → 1 + 1 = 2.',
        estado: { contador: '2', nota: '8', soma: '15' },
        dica: 'Duas notas lidas.',
      },
      {
        linha: 7,
        descricao: 'enquanto contador < 3: 2 < 3 é verdadeiro, terceira volta começa.',
        estado: { contador: '2', nota: '8', soma: '15' },
        dica: 'Ainda falta uma nota.',
      },
      {
        linha: 8,
        descricao: 'leia(nota): o usuário digita 9, então nota passa a 9.',
        estado: { contador: '2', nota: '9', soma: '15' },
        dica: 'A terceira nota é 9.',
      },
      {
        linha: 9,
        descricao: 'soma <- soma + nota → 15 + 9 = 24.',
        estado: { contador: '2', nota: '9', soma: '24' },
        dica: '15 + 9 = ?',
      },
      {
        linha: 10,
        descricao: 'contador <- contador + 1 → 2 + 1 = 3.',
        estado: { contador: '3', nota: '9', soma: '24' },
        dica: 'Três notas lidas.',
      },
      {
        linha: 7,
        descricao: 'enquanto contador < 3: 3 < 3 é falso, então o laço termina.',
        estado: { contador: '3', nota: '9', soma: '24' },
        dica: '3 é menor que 3?',
      },
      {
        linha: 12,
        descricao: 'media <- soma / contador → 24 / 3 = 8.',
        estado: { contador: '3', nota: '9', soma: '24', media: '8' },
        dica: 'Divida a soma pelo número de notas lidas (o contador).',
      },
      {
        linha: 13,
        descricao: 'escreva("Media: ", media): o programa mostra Media: 8.',
        estado: { contador: '3', nota: '9', soma: '24', media: '8' },
        dica: 'A exibição não altera os valores.',
      },
      {
        linha: null,
        descricao: 'Fim do algoritmo: média 8 com três notas.',
        estado: { contador: '3', nota: '9', soma: '24', media: '8' },
        dica: 'Confirme o estado final antes de ver a saída.',
      },
    ],
    saida: 'Media: 8',
    explicacaoFinal:
      'A soma é 7 + 8 + 9 = 24 e o contador terminou em 3, então a média é 24 / 3 = 8. Repare que o contador serve para duas coisas: controlar o laço (contador < 3) e informar por quantos valores dividir no final. É por isso que dividir por uma quantidade fixa "3" seria menos flexível do que dividir pelo contador.',
  },
]
