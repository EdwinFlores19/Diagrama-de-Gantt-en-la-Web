/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: 'hsl(var(--bg))',
        panel: 'hsl(var(--panel))',
        'panel-hover': 'hsl(var(--panel-hover))',
        muted: 'hsl(var(--muted))',
        'muted-foreground': 'hsl(var(--muted-foreground))',
        accent: 'hsl(var(--accent))',
        'accent-foreground': 'hsl(var(--accent-foreground))',
        destructive: 'hsl(var(--destructive))',
      },
      fontSize: {
        'body': '1rem',
        'h1': ['2.5rem', { fontWeight: '700' }],
        'h2': ['2rem', { fontWeight: '600' }],
        'h3': ['1.75rem', { fontWeight: '600' }],
        'h4': ['1.25rem', { fontWeight: '600' }],
      },
      borderRadius: {
        lg: `0.5rem`,
        md: `calc(0.5rem - 2px)`,
        sm: `calc(0.5rem - 4px)`,
      },
      boxShadow: {
        'soft': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)',
      },
      transitionProperty: {
        'width': 'width',
        'spacing': 'margin, padding',
      },
      transitionDuration: {
        '150': '150ms',
      }
    },
  },
  plugins: [],
}
