export default defineConfig({
  plugins: [react()],
  base: '/BookMyShow-Frontend/Adminsui/',
  server: {
    host: '0.0.0.0',
    port: 5172,
    strictPort: true
  }
})