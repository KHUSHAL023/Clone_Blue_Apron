/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      "colors": {
        "primary-fixed": "#dde1ff",
        "on-secondary-container": "#694000",
        "surface-container": "#eeedf5",
        "outline": "#757683",
        "on-primary-fixed": "#001452",
        "surface-container-high": "#e9e7f0",
        "secondary-container": "#fda625",
        "on-error": "#ffffff",
        "tertiary": "#351100",
        "secondary-fixed-dim": "#ffb961",
        "error": "#ba1a1a",
        "secondary": "#865300",
        "inverse-surface": "#2f3036",
        "on-primary-container": "#7c93f3",
        "tertiary-container": "#572000",
        "surface-bright": "#fbf8ff",
        "surface-tint": "#3f58b3",
        "inverse-primary": "#b7c4ff",
        "outline-variant": "#c5c5d4",
        "on-primary-fixed-variant": "#243f9a",
        "on-secondary-fixed-variant": "#663e00",
        "secondary-fixed": "#ffddb9",
        "surface-dim": "#dad9e1",
        "on-surface-variant": "#444652",
        "primary": "#001553",
        "on-tertiary": "#ffffff",
        "background": "#fbf8ff",
        "surface-container-low": "#f4f2fb",
        "on-surface": "#1a1b21",
        "tertiary-fixed": "#ffdbcb",
        "on-background": "#1a1b21",
        "surface-variant": "#e3e1ea",
        "on-tertiary-container": "#fd6c00",
        "primary-fixed-dim": "#b7c4ff",
        "tertiary-fixed-dim": "#ffb692",
        "surface-container-highest": "#e3e1ea",
        "surface": "#fbf8ff",
        "on-primary": "#ffffff",
        "inverse-on-surface": "#f1f0f8",
        "primary-container": "#002684",
        "error-container": "#ffdad6",
        "on-secondary": "#ffffff",
        "on-secondary-fixed": "#2b1700",
        "on-tertiary-fixed-variant": "#7a3000",
        "surface-container-lowest": "#ffffff",
        "on-tertiary-fixed": "#341100",
        "on-error-container": "#93000a"
      },
      "borderRadius": {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "full": "9999px"
      },
      "spacing": {
        "gutter": "24px",
        "margin-mobile": "16px",
        "unit": "8px",
        "container-max": "1280px",
        "margin-desktop": "40px"
      },
      "fontFamily": {
        "body-md": ["Inter", "sans-serif"],
        "headline-md": ["Noto Serif", "serif"],
        "display-lg": ["Noto Serif", "serif"],
        "label-bold": ["Inter", "sans-serif"],
        "body-lg": ["Inter", "sans-serif"],
        "headline-sm": ["Noto Serif", "serif"]
      },
      "fontSize": {
        "body-md": ["16px", {"lineHeight": "1.5", "fontWeight": "400"}],
        "headline-md": ["32px", {"lineHeight": "1.2", "fontWeight": "600"}],
        "display-lg": ["48px", {"lineHeight": "1.1", "letterSpacing": "-0.02em", "fontWeight": "700"}],
        "label-bold": ["14px", {"lineHeight": "1.2", "letterSpacing": "0.05em", "fontWeight": "600"}],
        "body-lg": ["18px", {"lineHeight": "1.6", "fontWeight": "400"}],
        "headline-sm": ["24px", {"lineHeight": "1.3", "fontWeight": "600"}]
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/container-queries')
  ],
}
