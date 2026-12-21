import { useEffect, useReducer } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import './App.css'
import { format, initialState, reducer } from './calculator.ts'
import type { Action, Operator, State } from './calculator.ts'

// Icona disegnata in SVG: il simbolo ⌫ non è presente in tutti i font.
const backspaceIcon = (
  <svg
    viewBox="0 0 24 24"
    width="36"
    height="36"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M9 5h12v14H9l-7-7z" />
    <path d="m12 9 6 6m0-6-6 6" />
  </svg>
)

type Key = {
  label: ReactNode
  action: Action
  /** Nome letto dagli screen reader, se l'etichetta è un simbolo. */
  name?: string
  variant?: 'function' | 'operator' | 'equals'
  wide?: boolean
}

const digit = (d: string): Key => ({ label: d, action: { type: 'digit', digit: d } })

const operator = (op: Operator, name: string): Key => ({
  label: op,
  name,
  action: { type: 'operator', operator: op },
  variant: 'operator',
})

// L'ordine dell'elenco è l'ordine dei tasti nella griglia a 4 colonne.
const KEYS: Key[] = [
  { label: 'C', name: 'Azzera', action: { type: 'clear' }, variant: 'function', wide: true },
  { label: backspaceIcon, name: 'Cancella', action: { type: 'delete' }, variant: 'function', wide: true },
  digit('7'), digit('8'), digit('9'), operator('÷', 'Dividi'),
  digit('4'), digit('5'), digit('6'), operator('×', 'Moltiplica'),
  digit('1'), digit('2'), digit('3'), operator('−', 'Sottrai'),
  digit('0'),
  { label: ',', name: 'Virgola', action: { type: 'decimal' } },
  { label: '=', name: 'Uguale', action: { type: 'equals' }, variant: 'equals' },
  operator('+', 'Somma'),
]

/** Traduce un tasto della tastiera in un'azione della calcolatrice. */
function actionFromKeyboard(key: string): Action | null {
  if (/^[0-9]$/.test(key)) return { type: 'digit', digit: key }

  switch (key) {
    case ',':
    case '.':
      return { type: 'decimal' }
    case '+':
      return { type: 'operator', operator: '+' }
    case '-':
      return { type: 'operator', operator: '−' }
    case '*':
      return { type: 'operator', operator: '×' }
    case '/':
      return { type: 'operator', operator: '÷' }
    case 'Enter':
    case '=':
      return { type: 'equals' }
    case 'Backspace':
      return { type: 'delete' }
    case 'Escape':
      return { type: 'clear' }
    default:
      return null
  }
}

/** Le tre righe dell'operazione in colonna. */
function columnRows(state: State) {
  const { entry, accumulator, operator, lastOperation, error } = state
  const typed = entry === null ? '' : format(entry)

  if (error) return { first: '', operator: '', second: '', result: error }

  if (lastOperation) {
    return {
      first: format(lastOperation.first),
      operator: lastOperation.operator,
      second: format(lastOperation.second),
      result: format(accumulator ?? 0),
    }
  }

  if (operator) {
    return { first: format(accumulator ?? 0), operator, second: typed, result: '' }
  }

  return { first: typed || '0', operator: '', second: '', result: '' }
}

function App() {
  const [state, dispatch] = useReducer(reducer, initialState)

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Lascia al browser le scorciatoie come Ctrl+- (zoom).
      if (event.ctrlKey || event.metaKey || event.altKey) return

      const action = actionFromKeyboard(event.key)
      if (!action) return

      // Evita che Invio "clicchi" anche il pulsante selezionato.
      event.preventDefault()
      dispatch(action)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const rows = columnRows(state)

  // I numeri lunghi si rimpiccioliscono per restare nel foglio.
  const longest = Math.max(
    rows.first.length,
    rows.second.length + 2,
    state.error ? 0 : rows.result.length,
  )
  const scale = { '--scale': Math.min(1, 6 / longest) } as CSSProperties

  return (
    <main className="calculator" aria-label="Calcolatrice">
      <div className="screen" style={scale} aria-live="polite">
        <div className="sum">
          <div className="row">{rows.first}</div>
          <div className="row">
            {rows.operator && <span className="sign">{rows.operator}</span>}
            {rows.second}
          </div>
          <output className={state.error ? 'result is-error' : 'result'}>{rows.result}</output>
        </div>
      </div>

      <div className="keypad">
        {KEYS.map((key) => (
          <button
            key={key.name ?? String(key.label)}
            type="button"
            className={['key', key.variant, key.wide && 'wide'].filter(Boolean).join(' ')}
            aria-label={key.name}
            onClick={() => dispatch(key.action)}
          >
            {key.label}
          </button>
        ))}
      </div>
    </main>
  )
}

export default App
