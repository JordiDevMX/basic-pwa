import { defineConfig } from "vite";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import { VitePWA } from "vite-plugin-pwa";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["favicon.svg", "robots.txt"],
      // Para funcionar offline
      workbox: {
        navigateFallback: "/index.html",
        globPatterns: ["**/*.{js,css,html,ico,png,svg,jpg}"],
      },
      manifest: {
        name: "First PWA",
        short_name: "FPWA",
        description: "App React+Vite PWA",
        start_url: "/",
        display: "standalone",
        background_color: "#fff",
        theme_color: "#228be6",
        screenshots: [
          {
            src: "/screenshots/728x410.png",
            sizes: "728x410",
            type: "image/png",
            form_factor: "wide",
          },
          {
            src: "/screenshots/736x1309.png",
            sizes: "736x1309",
            type: "image/png",
            form_factor: "narrow",
          },
        ],
        icons: [
          {
            src: "/icons/icon-128x128.png",
            sizes: "128x128",
            type: "image/png",
          },
          {
            src: "/icons/icon-144x144.png",
            sizes: "144x144",
            type: "image/png",
          },
          {
            src: "/icons/icon-192x192.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "/icons/icon-512x512.png",
            sizes: "512x512",
            type: "image/png",
          },
        ],
      },
    }),
  ],
});
