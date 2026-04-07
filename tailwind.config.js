/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        MainBody: 'var(--color-main-body)',
        MainText: 'var(--color-main-text)',
        PrimaryBack: 'var(--color-primary-back)',
        SecondaryBack: 'var(--color-secondary-back)',
        GenericBorder: 'var(--color-generic-border)',
        DarkRed: 'var(--color-dark-red)',
        DarkGreen: 'var(--color-dark-green)',
        GenericHover: 'var(--color-generic-hover)',
      },
    },
  },
}
