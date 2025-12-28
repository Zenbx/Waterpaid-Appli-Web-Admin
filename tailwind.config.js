module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          blue: '#0077FF',
          dark: '#0056B3',
          light: '#3399FF',
        },
        white: '#FFFFFF',
        lightGray: '#F2F2F2',

        success: '#4CAF50',
        warning: '#FF9800',
        error: '#F44336',
        info: '#2196F3',

        textDark: '#1F2937',
        textMedium: '#4B5563',
        textLight: '#9CA3AF',

        bgLight: '#F9FAFB',
        bgWhite: '#FFFFFF',
        borderGray: '#E5E7EB',
      },
    },
  },
  plugins: [],
};
