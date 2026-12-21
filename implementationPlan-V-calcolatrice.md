# Piano di implementazione: calcolatrice

## Obiettivo

Una pagina (SPA) in React e TypeScript con una calcolatrice di base. Nessun salvataggio: ricaricando la pagina si riparte da zero.

## Decisioni prese

- Un calcolo alla volta, in ordine di inserimento: `2 + 3 × 4 =` fa `20`.
- Tasti: cifre `0-9`, `+ − × ÷`, `=`, `,` (virgola), `C` (azzera), `⌫` (cancella l'ultima cifra).
- Niente cambio segno. I risultati possono comunque essere negativi (`2 − 5 = −3`).
- Si usa anche da tastiera.
- Stile "Notte": sfondo scuro, operazioni color ambra.
- Nessuna libreria aggiuntiva.

## Come si comporta

| Situazione | Risultato |
| --- | --- |
| `2 + 3 ×` | appena premi `×` mostra `5` |
| due operazioni di fila (`+` poi `−`) | vale l'ultima |
| `=` con operazione incompleta | non succede nulla |
| cifra dopo `=` | inizia un calcolo nuovo |
| operazione dopo `=` | continua dal risultato |
| `⌫` sull'ultima cifra rimasta | torna a `0` |
| `⌫` su un risultato | non succede nulla |
| divisione per zero | messaggio di errore; `C` o una cifra fanno ripartire |
| numeri lunghi | massimo 12 cifre inserite; risultati arrotondati a 12 cifre significative |

## Tasti della tastiera

`0-9`, `,` o `.`, `+`, `-`, `*`, `/`, `Invio` o `=`, `Backspace` (cancella), `Esc` (azzera).

## Modifiche ai file

| File | Cosa cambia | Perché |
| --- | --- | --- |
| `src/calculator.ts` (nuovo) | logica dei calcoli, senza grafica | si legge e si controlla da sola |
| `src/App.tsx` | schermo, pulsanti, tastiera | è la pagina della calcolatrice |
| `src/App.css` | stile della calcolatrice | stile "Notte" |
| `src/index.css` | sfondo, font, impostazioni generali | sostituisce lo stile dimostrativo |
| `index.html` | lingua italiana e titolo "Calcolatrice" | nome corretto nella scheda |
| `public/favicon.svg` | icona propria | toglie il logo di Vite |
| `vite.config.ts` | controllo periodico dei file (`usePolling`) | la pagina si aggiorna anche con il progetto sotto `/mnt/c` |
| `src/assets/`, `public/icons.svg` | eliminati | servivano solo alla pagina dimostrativa |
| `README.md` | documentazione del progetto | chiunque può avviarlo e modificarlo |
| `todo.md` | elenco dei lavori | rispecchia le modifiche |

## Passi

1. Scrivere la logica in `src/calculator.ts`.
2. Scrivere la pagina e gli stili.
3. Pulire i file dimostrativi.
4. Aggiornare `vite.config.ts`, `README.md` e `todo.md`.
5. Verificare con `npm run lint`, `npm run build` e le prove della tabella "Come si comporta".
6. Rinominare questo file in `implementationPlan-V-calcolatrice.md`.
7. Commit e creazione dello zip.

## Consegna

Dopo il commit, dalla cartella del progetto:

```bash
git archive -o ../giacomazzi03pre-esame.zip HEAD
```

Lo zip contiene solo i file salvati con git, quindi senza `node_modules`. Il caricamento su Classroom va fatto a mano.
