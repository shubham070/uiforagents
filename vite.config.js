import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    proxy: {
      '/WeatherForecast': {
        target: 'https://localhost:7028',
        changeOrigin: true,
        secure: false,
      },
      '/agent': {
        target: 'https://localhost:7028',
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
