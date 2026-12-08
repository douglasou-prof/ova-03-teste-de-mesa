import { useMemo, useState, type ReactNode } from 'react'
import {
  ArrowRight,
  Check,
  CheckCircle2,
  CircleCheckBig,
  Code2,
  Lightbulb,
  Play,
  Table2,
  Terminal,
  Trophy,
} from 'lucide-react'
import { Layout } from './components/Layout'
import {
  Card,
  Feedback,
  Hint,
  PrimaryButton,
  Progress,
  RestartButton,
  ScorePill,
  SectionTitle,
  StatBox,
} from './components/ui'
import { ovaConfig } from './ova.config'
import { EXERCICIOS } from './data/exercicios'

type Progresso = {
  passo: number
  pontos: number
  erros: number
  confirmado: boolean
  valores: Record<string, string>
}

type FeedbackMsg = {
  status: 'correct' | 'wrong' | 'info'
  title: string
  texto: ReactNode
  itens?: string[]
}

const PONTOS_POR_PASSO = 10

function progressoInicial(): Progresso {
  return { passo: 0, pontos: 0, erros: 0, confirmado: false, valores: {} }
}

/** Aceita "7", "7,5", "7.5" e valores com espaços. */
function parseValor(bruto: string): number | null {
  const limpo = bruto.trim().replace(/\s+/g, '').replace(',', '.')
  if (limpo === '') return null
  if (!/^-?\d+(\.\d+)?$/.test(limpo)) return null
  const numero = Number(limpo)
  return Number.isFinite(numero) ? numero : null
}

export default function App() {
  const [indice, setIndice] = useState(0)
  const [progressos, setProgressos] = useState<Progresso[]>(() => EXERCICIOS.map(progressoInicial))
  const [feedback, setFeedback] = useState<FeedbackMsg | null>(null)

  const exercicio = EXERCICIOS[indice]
  const progresso = progressos[indice]
  const passo = exercicio.passos[progresso.passo]
  const totalPassos = exercicio.passos.length
  const finalizado = progresso.passo === totalPassos - 1 && progresso.confirmado
  const totalPontos = totalPassos * PONTOS_POR_PASSO

  const concluidos = useMemo(
    () =>
      EXERCICIOS.filter((ex, i) => {
        const prog = progressos[i]
        return prog.passo === ex.passos.length - 1 && prog.confirmado
      }).length,
    [progressos],
  )

  const atualizarProgresso = (mudanca: Partial<Progresso>) => {
    setProgressos((atual) =>
      atual.map((item, i) => (i === indice ? { ...item, ...mudanca } : item)),
    )
  }

  const trocarExercicio = (novo: number) => {
    if (novo === indice) return
    setIndice(novo)
    setFeedback(null)
  }

  const reiniciar = () => {
    setProgressos((atual) => atual.map((item, i) => (i === indice ? progressoInicial() : item)))
    setFeedback(null)
  }

  const conferir = () => {
    if (progresso.confirmado) return

    const erros: string[] = []
    Object.entries(passo.estado).forEach(([nome, esperado]) => {
      const bruto = progresso.valores[nome] ?? ''
      if (bruto.trim() === '') {
        erros.push(`Preencha o valor de ${nome}.`)
        return
      }
      const numero = parseValor(bruto)
      if (numero === null) {
        erros.push(`${nome}: "${bruto.trim()}" não é um número válido. Use apenas algarismos e, se precisar, vírgula ou ponto decimal.`)
        return
      }
      if (Math.abs(numero - Number(esperado)) > 1e-9) {
        erros.push(`${nome}: você escreveu ${bruto.trim()}, mas depois desta linha ${nome} vale ${esperado}.`)
      }
    })

    if (erros.length > 0) {
      atualizarProgresso({ erros: progresso.erros + 1 })
      setFeedback({
        status: 'wrong',
        title: 'Ainda não é esse o estado das variáveis',
        texto: 'Releia a linha destacada e refaça a conta. Você pode corrigir os campos e conferir de novo.',
        itens: erros,
      })
      return
    }

    atualizarProgresso({ confirmado: true, pontos: progresso.pontos + PONTOS_POR_PASSO })
    setFeedback({
      status: 'correct',
      title: `Passo correto! +${PONTOS_POR_PASSO} pontos`,
      texto: passo.descricao,
    })
  }

  const avancar = () => {
    if (!progresso.confirmado || finalizado) return
    atualizarProgresso({ passo: progresso.passo + 1, confirmado: false, valores: {} })
    setFeedback(null)
  }

  const passoConcluidos = progresso.passo + (progresso.confirmado ? 1 : 0)

  return (
    <Layout>
      <div className="mb-5 grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
        <div>
          <span className="chip bg-brand-100 text-brand-700">
            <Table2 size={14} aria-hidden="true" /> Bloco C · Teste de mesa
          </span>
          <h2 className="mt-2 text-2xl font-black text-slate-900 sm:text-3xl">{ovaConfig.titulo}</h2>
          <p className="mt-1 max-w-2xl text-sm text-slate-600">
            Teste de mesa é executar o programa com papel e caneta: a cada linha, anote o novo valor de cada variável.
            Faça isso aqui, passo a passo, antes de rodar o código de verdade.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <ScorePill score={progresso.pontos} total={totalPontos} />
          <span className="chip bg-slate-100 text-slate-700">
            <CircleCheckBig size={13} aria-hidden="true" /> Exercícios concluídos: {concluidos}/{EXERCICIOS.length}
          </span>
          <RestartButton onClick={reiniciar} />
        </div>
      </div>

      <div className="mb-4 grid gap-2 sm:grid-cols-3" role="group" aria-label="Escolher exercício">
        {EXERCICIOS.map((ex, i) => {
          const ativo = i === indice
          const prog = progressos[i]
          const feito = prog.passo === ex.passos.length - 1 && prog.confirmado
          return (
            <button
              key={ex.id}
              type="button"
              onClick={() => trocarExercicio(i)}
              aria-current={ativo ? 'step' : undefined}
              aria-label={`Exercício ${i + 1}: ${ex.titulo}${feito ? ' (concluído)' : ''}`}
              className={`rounded-xl border px-3 py-2 text-left transition ${
                ativo
                  ? 'border-brand-500 bg-brand-600 text-white shadow-lift'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-brand-300 hover:bg-brand-50'
              }`}
            >
              <span className={`text-[10px] font-black uppercase tracking-wide ${ativo ? 'text-brand-100' : 'text-brand-600'}`}>
                Exercício {i + 1} {feito ? '· concluído' : ''}
              </span>
              <span className="block text-sm font-extrabold leading-tight">{ex.titulo}</span>
              <span className={`text-[11px] ${ativo ? 'text-brand-100' : 'text-slate-500'}`}>{ex.resumo}</span>
            </button>
          )
        })}
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
        <Card className="min-w-0">
          <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
            <SectionTitle
              icon={<Code2 size={18} />}
              title={exercicio.titulo}
              hint="A linha destacada é a próxima que o computador vai executar"
            />
            <span className="chip bg-slate-900 text-slate-100">
              Passo {progresso.passo + 1} de {totalPassos}
            </span>
          </div>

          <p className="mb-3 rounded-xl bg-brand-50 px-3 py-2 text-sm text-brand-900">
            <strong>Enunciado:</strong> {exercicio.enunciado}
          </p>

          <div className="overflow-x-auto rounded-2xl bg-slate-900 p-2 shadow-lift">
            <ol className="min-w-max py-1" aria-label="Código do exercício">
              {exercicio.linhas.map((linha, i) => {
                const numero = i + 1
                const atual = passo.linha === numero
                return (
                  <li
                    key={numero}
                    aria-current={atual ? 'step' : undefined}
                    className={`flex items-center gap-3 rounded-md px-2 py-1 font-mono text-[12.5px] leading-relaxed sm:text-[13.5px] ${
                      atual ? 'bg-brand-500 text-white shadow-lg' : 'text-slate-100'
                    }`}
                  >
                    <span
                      className={`flex w-5 shrink-0 items-center gap-1 text-[11px] ${
                        atual ? 'font-black text-white' : 'text-slate-500'
                      }`}
                      aria-hidden="true"
                    >
                      {atual ? <Play size={10} /> : null}
                      {numero}
                    </span>
                    <span className="whitespace-pre">{linha.length > 0 ? linha : ' '}</span>
                    {atual ? <span className="sr-only">linha atual</span> : null}
                  </li>
                )
              })}
            </ol>
          </div>

          <div className="mt-3">
            <Progress value={passoConcluidos} max={totalPassos} label="Passos concluídos" />
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2">
            <StatBox label="Passo" value={`${progresso.passo + 1}/${totalPassos}`} />
            <StatBox label="Pontos" value={`${progresso.pontos}`} tone="good" />
            <StatBox label="Erros" value={`${progresso.erros}`} tone={progresso.erros > 0 ? 'warn' : 'default'} />
          </div>

          {finalizado ? (
            <div className="mt-3 animate-pop rounded-xl border border-emerald-200 bg-emerald-50 p-3">
              <p className="flex items-center gap-2 text-sm font-black text-emerald-900">
                <Terminal size={16} aria-hidden="true" /> Saída do programa
              </p>
              <pre className="mt-1 rounded-lg bg-slate-900 px-3 py-2 font-mono text-sm font-bold text-emerald-300">
                {exercicio.saida}
              </pre>
            </div>
          ) : null}
        </Card>

        {finalizado ? (
          <Card className="animate-pop border-emerald-200">
            <div className="flex flex-col items-center gap-2 py-2 text-center">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-lift">
                <Trophy size={26} aria-hidden="true" />
              </span>
              <h2 className="text-xl font-black text-slate-900">Teste de mesa concluído!</h2>
              <p className="max-w-sm text-sm text-slate-600">
                Você acompanhou todas as {totalPassos} etapas de "{exercicio.titulo}" e chegou à saída{' '}
                <strong className="font-mono text-slate-900">{exercicio.saida}</strong>.
              </p>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2">
              <StatBox label="Pontos" value={`${progresso.pontos}/${totalPontos}`} tone="good" />
              <StatBox label="Erros" value={`${progresso.erros}`} tone={progresso.erros > 0 ? 'warn' : 'default'} />
              <StatBox label="Etapas" value={`${totalPassos}`} />
            </div>

            <div className="mt-3 rounded-xl bg-emerald-50 p-3 text-sm leading-relaxed text-emerald-900">
              <p className="mb-1 flex items-center gap-2 font-extrabold">
                <CheckCircle2 size={16} aria-hidden="true" /> O que esse teste ensinou
              </p>
              {exercicio.explicacaoFinal}
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              <RestartButton onClick={reiniciar} />
              <PrimaryButton onClick={() => trocarExercicio((indice + 1) % EXERCICIOS.length)}>
                {indice + 1 < EXERCICIOS.length ? 'Próximo exercício' : 'Voltar ao primeiro'}
                <ArrowRight size={16} aria-hidden="true" />
              </PrimaryButton>
            </div>
          </Card>
        ) : (
          <div className="space-y-4">
            <Card>
              <SectionTitle
                icon={<Table2 size={18} />}
                title="Tabela de variáveis"
                hint="O que cada variável vale depois da linha destacada?"
              />

              <form
                onSubmit={(event) => {
                  event.preventDefault()
                  conferir()
                }}
              >
                <table className="w-full border-separate border-spacing-y-1.5 text-sm">
                  <caption className="sr-only">
                    Variáveis do exercício e seus valores depois do passo atual
                  </caption>
                  <thead>
                    <tr className="text-left text-[10px] font-black uppercase tracking-wide text-slate-500">
                      <th scope="col" className="w-1/2 px-2">
                        Variável
                      </th>
                      <th scope="col" className="px-2">
                        Valor
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {exercicio.variaveis.map((nome) => {
                      const definida = Object.prototype.hasOwnProperty.call(passo.estado, nome)
                      return (
                        <tr key={nome}>
                          <th scope="row" className="rounded-l-xl bg-slate-50 px-2 py-1.5 text-left">
                            <code className="font-mono text-sm font-bold text-slate-800">{nome}</code>
                          </th>
                          <td className="rounded-r-xl bg-slate-50 px-2 py-1.5">
                            {definida ? (
                              <input
                                type="text"
                                inputMode="decimal"
                                autoComplete="off"
                                value={progresso.valores[nome] ?? ''}
                                readOnly={progresso.confirmado}
                                onChange={(event) =>
                                  atualizarProgresso({
                                    valores: { ...progresso.valores, [nome]: event.target.value },
                                  })
                                }
                                aria-label={`Valor da variável ${nome} depois do passo ${progresso.passo + 1}`}
                                placeholder="digite"
                                className={`w-full rounded-lg border px-2 py-1.5 text-right font-mono text-sm font-bold transition ${
                                  progresso.confirmado
                                    ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                                    : 'border-slate-300 bg-white text-slate-900 focus:border-brand-500'
                                }`}
                              />
                            ) : (
                              <span className="flex items-center justify-end gap-1 px-2 py-1.5 text-xs font-semibold text-slate-400">
                                ainda não existe
                              </span>
                            )}
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>

                <p className="mt-1 text-[11px] font-semibold text-slate-500">
                  Aceita vírgula ou ponto decimal (por exemplo, 7,5 ou 7.5). Pressione Enter para conferir.
                </p>

                <div className="mt-3 flex flex-wrap gap-2">
                  <PrimaryButton type="submit" disabled={progresso.confirmado}>
                    <Check size={16} aria-hidden="true" /> Conferir passo
                  </PrimaryButton>
                  <PrimaryButton
                    type="button"
                    onClick={avancar}
                    disabled={!progresso.confirmado || progresso.passo >= totalPassos - 1}
                    className="bg-emerald-600 hover:bg-emerald-700"
                  >
                    Avançar <ArrowRight size={16} aria-hidden="true" />
                  </PrimaryButton>
                </div>
              </form>

              <div className="mt-3">
                {feedback ? (
                  <Feedback status={feedback.status} title={feedback.title}>
                    <p>{feedback.texto}</p>
                    {feedback.itens ? (
                      <ul className="mt-2 list-disc space-y-1 pl-5 font-semibold">
                        {feedback.itens.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    ) : null}
                  </Feedback>
                ) : (
                  <Feedback status="info" title="Sua vez">
                    {passo.linha === null
                      ? 'O programa chegou ao fim. Confirme o estado final das variáveis para ver a saída.'
                      : `Execute mentalmente a linha ${passo.linha}, preencha os valores e clique em "Conferir passo". O botão "Avançar" libera quando o passo estiver certo.`}
                  </Feedback>
                )}
              </div>
            </Card>

            <Card>
              <SectionTitle icon={<Lightbulb size={18} />} title="Dica do passo" hint="Sem entregar a resposta" />
              <Hint>{passo.dica ?? exercicio.dicaInicial}</Hint>
            </Card>
          </div>
        )}
      </div>
    </Layout>
  )
}
