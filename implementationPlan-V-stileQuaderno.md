# Piano: stile "Quaderno"

Obiettivo: sostituire il tema "Notte" con la proposta B (foglio a quadretti, operazione in colonna).

1. `src/calculator.ts`: `lastOperation` passa da stringa a oggetto `{ first, operator, second }`, per scrivere l'operazione in colonna. I calcoli non cambiano.
2. `src/App.tsx`: schermo su tre righe (primo numero; operatore e secondo numero; risultato) e nuovo ordine dei tasti (`C` e cancella larghi; ultima riga `0 , = +`).
3. `src/index.css`, `src/App.css`: quadretti, margine rosso, tasti "disegnati a mano".
4. `index.html` (font Shantell Sans), `public/favicon.svg`.
5. `README.md`, `todo.md`.
6. Verifica: lint, build, controllo a schermo su una copia.
