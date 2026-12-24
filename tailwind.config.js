/** @type {import('tailwindcss').Config} */
export default {
  content: ["src/**/*.{njk,md,html}"],
  theme: {
    extend: {
      // Paleta tomada del logo y la portada 2028
      colors: {
        tinta: "#193D87",
        noche: "#112A61",
        azul: "#2F67B1",
        niebla: "#8498B8",
        papel: "#FEF8F0",
        crema: "#FBEADB",
        durazno: "#F6B29B",
        coral: "#C73A2A",
        texto: "#2B3552",
      },
      fontFamily: {
        titulo: ['"Cormorant Garamond"', "Georgia", "serif"],
        cuerpo: ['"Alegreya Sans"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
