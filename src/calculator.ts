// Logica della calcolatrice: nessun riferimento alla grafica.

export type Operator = '+' | '−' | '×' | '÷'

export type Operation = {
  first: number
  operator: Operator
  second: number
}

export type State = {
  /** Numero che si sta digitando (con il punto decimale), null se non si sta digitando. */
  entry: string | null
  /** Primo operando, oppure ultimo risultato. */
  accumulator: number | null
  operator: Operator | null
  /** Operazione appena conclusa con "=", mostrata sopra il risultato. */
  lastOperation: Operation | null
  error: string | null
}

export type Action =
  | { type: 'digit'; digit: string }
  | { type: 'decimal' }
  | { type: 'operator'; operator: Operator }
  | { type: 'equals' }
  | { type: 'delete' }
  | { type: 'clear' }

export const initialState: State = {
  entry: null,
  accumulator: null,
  operator: null,
  lastOperation: null,
  error: null,
}

const MAX_DIGITS = 12

const countDigits = (value: string) => value.replace('.', '').length

/** Formato italiano: virgola decimale e segno meno tipografico. */
export const format = (value: string | number) =>
  String(value).replace('.', ',').replace(/-/g, '−')

/** Restituisce il risultato, oppure il messaggio di errore. */
function compute(a: number, b: number, operator: Operator): number | string {
  if (operator === '÷' && b === 0) return 'Impossibile dividere per zero'

  const raw = {
    '+': a + b,
    '−': a - b,
    '×': a * b,
    '÷': a / b,
  }[operator]

  if (!Number.isFinite(raw)) return 'Numero troppo grande'

  // Arrotonda a 12 cifre significative: 0,1 + 0,2 diventa 0,3.
  return Number(raw.toPrecision(MAX_DIGITS))
}

/** Avvia un nuovo calcolo se sullo schermo c'è un risultato o un errore. */
function startTyping(state: State): State {
  if (state.error) return initialState
  const showingResult = state.entry === null && state.operator === null
  return showingResult ? initialState : { ...state, lastOperation: null }
}

export function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'digit': {
      const next = startTyping(state)
      if (next.entry === null || next.entry === '0') {
        return { ...next, entry: action.digit }
      }
      if (countDigits(next.entry) >= MAX_DIGITS) return next
      return { ...next, entry: next.entry + action.digit }
    }

    case 'decimal': {
      const next = startTyping(state)
      if (next.entry === null) return { ...next, entry: '0.' }
      if (next.entry.includes('.') || countDigits(next.entry) >= MAX_DIGITS) {
        return next
      }
      return { ...next, entry: next.entry + '.' }
    }

    case 'operator': {
      if (state.error) return state

      let accumulator = state.accumulator ?? 0
      if (state.entry !== null) {
        const value = Number(state.entry)
        if (state.operator === null) {
          accumulator = value
        } else {
          // C'è un calcolo in sospeso: eseguilo prima di proseguire.
          const result = compute(accumulator, value, state.operator)
          if (typeof result === 'string') {
            return { ...initialState, error: result }
          }
          accumulator = result
        }
      }

      return {
        ...initialState,
        accumulator,
        operator: action.operator,
      }
    }

    case 'equals': {
      const { accumulator, operator, entry } = state
      if (accumulator === null || operator === null || entry === null) {
        return state
      }

      const value = Number(entry)
      const result = compute(accumulator, value, operator)
      if (typeof result === 'string') {
        return { ...initialState, error: result }
      }

      return {
        ...initialState,
        accumulator: result,
        lastOperation: { first: accumulator, operator, second: value },
      }
    }

    case 'delete': {
      if (state.error) return initialState
      // Risultati e numeri già confermati non si modificano.
      if (state.entry === null) return state
      return { ...state, entry: state.entry.slice(0, -1) || '0' }
    }

    case 'clear':
      return initialState
  }
}
