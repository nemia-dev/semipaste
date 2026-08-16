import path from "path";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, loadEnv } from "vite";
import { tanstackRouter } from "@tanstack/router-plugin/vite";

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, process.cwd(), "");

    const backendUrl = env.VITE_BACKEND_URL || "http://localhost:8000";
    const frontendPort = Number(env.VITE_FRONTEND_PORT || env.FRONTEND_PORT || 5173);
    const usePolling = env.VITE_USE_POLLING === "true";
    const watchInterval = Number(env.VITE_WATCH_INTERVAL || 200);

    return {
        plugins: [
            tanstackRouter({
                target: "react",
                autoCodeSplitting: true,
            }),
            react(),
            tailwindcss(),
        ],
        server: {
            host: "0.0.0.0",
            port: frontendPort,
            strictPort: true,
            allowedHosts: true,
            watch: {
                usePolling,
                interval: usePolling ? watchInterval : undefined,
                ignored: [
                    "**/.idea/**",
                    "**/.pnpm-store/**",
                    "**/.tanstack/**",
                    "**/dist/**",
                ],
            },
            proxy: {
                "/api": {
                    target: backendUrl,
                    changeOrigin: true,
                },
                "/admin": {
                    target: backendUrl,
                    changeOrigin: true,
                },
                "/media": {
                    target: backendUrl,
                    changeOrigin: true,
                },
                "/static": {
                    target: backendUrl,
                    changeOrigin: true,
                },
            },
        },
        resolve: {
            alias: {
                "@": path.resolve(__dirname, "./src"),
            },
        },
        preview: {
            port: frontendPort,
        },
    };
});
