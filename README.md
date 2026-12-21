# Calcolatrice

Single Page Application in React e TypeScript (creata con Vite) con le quattro operazioni. Ha l'aspetto di un foglio di quaderno a quadretti e scrive l'operazione in colonna. Non salva nulla: ricaricando la pagina si riparte da zero.

## Requisiti

- Node.js 20.19+ oppure 22.12+ (consigliato installarlo con [nvm](https://github.com/nvm-sh/nvm))

## Avvio

```bash
npm install
npm run dev
```

Poi apri `http://localhost:5173`.

| Comando | Cosa fa |
| --- | --- |
| `npm run dev` | server di sviluppo con aggiornamento automatico |
| `npm run lint` | controllo del codice con Oxlint |
| `npm run build` | controllo dei tipi e versione di produzione in `dist/` |
| `npm run preview` | serve in locale il contenuto di `dist/` |

## Struttura

| File | Contenuto |
| --- | --- |
| `src/calculator.ts` | logica: stato, azioni, `reducer`, formattazione |
| `src/App.tsx` | schermo in colonna (`columnRows`), pulsanti (`KEYS`) e gestione della tastiera |
| `src/App.css` | foglio a quadretti, operazione in colonna e tasti |
| `src/index.css` | colori (variabili CSS), font e impostazioni generali |
| `src/main.tsx` | punto di ingresso di React |
| `index.html` | pagina di partenza; carica il font Shantell Sans |
| `public/favicon.svg` | icona della scheda |
| `vite.config.ts` | configurazione; `usePolling` serve in WSL con progetti sotto `/mnt/c` |

## Come funziona la logica

Lo stato è gestito con `useReducer`:

- `entry`: il numero che si sta digitando;
- `accumulator`: il primo operando o l'ultimo risultato;
- `operator`: l'operazione in attesa;
- `lastOperation`: l'operazione conclusa (`first`, `operator`, `second`);
- `error`: il messaggio di errore.

Ogni clic o tasto produce un'azione (`Action`) e `reducer` restituisce il nuovo stato. `calculator.ts` non dipende da React, quindi la logica si modifica e si prova da sola.

## Stile "Quaderno"

Lo schermo ha tre righe: primo numero; operatore e secondo numero; risultato sotto la linea. Le costruisce `columnRows` in `src/App.tsx`.

- Colori: variabili in `:root` (`src/index.css`).
- Quadretti: lato di 26px (`.calculator` in `src/App.css`); il margine rosso è `.calculator::before`.
- Numeri lunghi: `--scale`, calcolata in `App.tsx`, riduce il carattere delle righe.
- Schermi bassi (fino a 700px): la media query in fondo a `src/App.css` accorcia schermo e tasti.
- Il font arriva da Google Fonts: senza rete si usa un carattere di riserva.

## Comportamento

- Un calcolo alla volta, in ordine di inserimento: `2 + 3 × 4 =` dà `20`.
- Di due operazioni premute di fila vale l'ultima.
- Dopo `=`, una cifra inizia un calcolo nuovo e un'operazione continua dal risultato.
- `⌫` cancella l'ultima cifra del numero in scrittura; non modifica i risultati.
- La divisione per zero mostra un errore.
- Si inseriscono al massimo 12 cifre; i risultati sono arrotondati a 12 cifre significative.

## Tastiera

| Tasto | Azione |
| --- | --- |
| `0`–`9` | cifre |
| `,` o `.` | virgola |
| `+` `-` `*` `/` | operazioni |
| `Invio` o `=` | uguale |
| `Backspace` | cancella (`⌫`) |
| `Esc` | azzera (`C`) |

## Aggiungere un tasto

1. Aggiungi l'azione al tipo `Action` e gestiscila in `reducer` (`src/calculator.ts`).
2. Aggiungi il pulsante all'elenco `KEYS` (`src/App.tsx`).
3. Se serve, collega il tasto fisico in `actionFromKeyboard`.

## Consegna

```bash
git archive -o ../giacomazzi03pre-esame.zip HEAD
```

Lo zip contiene solo i file salvati con git, quindi senza `node_modules` e `dist`.
