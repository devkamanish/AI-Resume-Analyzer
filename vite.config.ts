import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, type Plugin } from "vite";

// Silences the Chrome DevTools auto-probe request in dev
// (Chrome 136+ sends GET /.well-known/appspecific/com.chrome.devtools.json)
function ignoreChromDevToolsRequest(): Plugin {
  return {
    name: "ignore-chrome-devtools-request",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url === "/.well-known/appspecific/com.chrome.devtools.json") {
          res.writeHead(204).end();
          return;
        }
        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [tailwindcss(), ignoreChromDevToolsRequest(), reactRouter()],
  resolve: {
    tsconfigPaths: true,
  },
});
