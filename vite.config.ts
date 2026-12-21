import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // In WSL i progetti sotto /mnt/c non notificano le modifiche ai file:
    // Vite deve controllarli periodicamente per aggiornare la pagina.
    watch: { usePolling: true, interval: 300 },
  },
})
