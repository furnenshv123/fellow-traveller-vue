// Wrapper for tools that expect a JS tailwind config file.
// It simply requires and re-exports the CJS config.
module.exports = require('./tailwind.config.cjs')
module.exports = {
  content:[
     "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./app.vue",
  ],
  purge: [],
  darkMode: false, 
  theme: {
    extend: {},
  },
  variants: {
    extend: {},
  },
  plugins: [],
}
