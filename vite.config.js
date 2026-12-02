
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";

const contactPlugin = () => ({
  name: "contact-api",
  configureServer(server) {
    server.middlewares.use("/api", (req, res, next) => {
      if (req.method === "GET" && (req.url === "/" || req.url === "")) {
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify({ message: "online", service: "maaz-portfolio" }));
        return;
      }

      if (req.method === "POST" && req.url === "/contact") {
        let body = "";

        req.on("data", (chunk) => {
          body += chunk;
        });

        req.on("end", () => {
          try {
            JSON.parse(body || "{}");
          } catch {
            /* ignore malformed payloads in local mock */
          }

          res.setHeader("Content-Type", "application/json");
          res.statusCode = 200;
          res.end(JSON.stringify({ ok: true }));
        });

        return;
      }

      next();
    });
  },
});

export default defineConfig({
  base: process.env.GITHUB_PAGES === "true" ? "/my-portfolio/" : "/",

  plugins: [react(), tailwindcss(), contactPlugin()],

  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },

  server: {
    host: "127.0.0.1",
    port: 3847,
  },

  preview: {
    host: "127.0.0.1",
    port: 3847,
  },
});
