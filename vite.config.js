import { resolve } from "path";
import { defineConfig } from "vite";

export default defineConfig({
  define: {
    global: "globalThis",
  },
  css: {
    lightningcss: { errorRecovery: true },
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        signin: resolve(__dirname, "signin.html"),
        register: resolve(__dirname, "register.html"),
        verify: resolve(__dirname, "verify.html"),
        ride: resolve(__dirname, "ride.html"),
        unicorns: resolve(__dirname, "unicorns.html"),
        investors: resolve(__dirname, "investors.html"),
        faq: resolve(__dirname, "faq.html"),
        apply: resolve(__dirname, "apply.html"),
      },
    },
  },
});
