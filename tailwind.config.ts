import animate from 'tailwindcss-animate'

// Tailwind config mapped to the CSS variables used in
// `app/assets/css/tailwind.css`. This file exposes semantic
// color and radius tokens that reference the CSS variables
// defined at runtime (or in :root) so classes like
// `bg-background` and `border-border` use your design tokens.

export default {
  content: [
    './app/**/*.{vue,ts,js,jsx,tsx}',
    './app.vue',
    './components/**/*.{vue,ts,js,jsx,tsx}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './plugins/**/*.{ts,js}',
    './utils/**/*.{ts,js}',
    './nuxt.config.ts'
  ],
  // Use class-based dark mode so you can toggle `.dark` on <html> or <body>
  darkMode: 'class',
  theme: {
    extend: {
      // Map Tailwind colors to your CSS variables (set in app/assets/css/tailwind.css)
      colors: {
        background: 'var(--color-background)',
        foreground: 'var(--color-foreground)',
        'on-white': 'var(--color-on-white)',
        card: 'var(--color-card)',
        'card-foreground': 'var(--color-card-foreground)',
        popover: 'var(--color-popover)',
        'popover-foreground': 'var(--color-popover-foreground)',
        primary: 'var(--color-primary)',
        'primary-foreground': 'var(--color-primary-foreground)',
        secondary: 'var(--color-secondary)',
        'secondary-foreground': 'var(--color-secondary-foreground)',
        muted: 'var(--color-muted)',
        'muted-foreground': 'var(--color-muted-foreground)',
        accent: 'var(--color-accent)',
        'accent-foreground': 'var(--color-accent-foreground)',
        destructive: 'var(--color-destructive)',
        'destructive-foreground': 'var(--color-destructive-foreground)',
        border: 'var(--color-border)',
        input: 'var(--color-input)',
        ring: 'var(--color-ring)',
        'chart-1': 'var(--color-chart-1)',
        'chart-2': 'var(--color-chart-2)',
        'chart-3': 'var(--color-chart-3)',
        'chart-4': 'var(--color-chart-4)',
        'chart-5': 'var(--color-chart-5)',
        sidebar: 'var(--color-sidebar)',
        'sidebar-foreground': 'var(--color-sidebar-foreground)',
        'sidebar-primary': 'var(--color-sidebar-primary)',
        'sidebar-primary-foreground': 'var(--color-sidebar-primary-foreground)',
        'sidebar-accent': 'var(--color-sidebar-accent)',
        'sidebar-accent-foreground': 'var(--color-sidebar-accent-foreground)',
        'sidebar-border': 'var(--color-sidebar-border)',
        'sidebar-ring': 'var(--color-sidebar-ring)'
      },

      // Use CSS variables for border radius tokens used in your CSS
      borderRadius: {
        DEFAULT: 'var(--radius)',
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
        xl: '30px'
      },

      // Font sizes mapped to semantic keys you requested.
      // Assumption: map the previously requested values like this:
      // xs -> 14px (small), sm -> 16px, base -> 20px, lg -> 28px, xl -> 60px
      // and add 2xl -> 96px for the largest value you asked for.
      fontSize: {
        xs: '14px',
        sm: '16px',
        base: '20px',
        lg: '28px',
        xl: '60px',
        '2xl': '96px'
      },

      // Icon sizes for width and height (use h-icon-sm, w-icon-lg, etc.)
      width: {
        'icon-xs': '12px',
        'icon-sm': '16px',
        'icon-base': '20px',
        'icon-lg': '24px',
        'icon-xl': '32px',
        'icon-2xl': '48px'
      },
      height: {
        'icon-xs': '12px',
        'icon-sm': '16px',
        'icon-base': '20px',
        'icon-lg': '24px',
        'icon-xl': '32px',
        'icon-2xl': '48px'
      },

      // Optional: set a sane default sans font that matches your CSS
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: [animate]
}
