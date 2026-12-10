import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router";
import { routes } from "./router";
import "./styles/index.css";

const CHUNK_RELOAD_KEY = "oglas:chunk-reload";
const CHUNK_RELOAD_WINDOW_MS = 15_000;

window.addEventListener("vite:preloadError", (event) => {
  let lastReload = 0;

  try {
    lastReload = Number(sessionStorage.getItem(CHUNK_RELOAD_KEY) ?? 0);
  } catch {
    // Storage can be unavailable in restricted browsing modes. Reloading still
    // gives the browser one opportunity to request the current deployment.
  }

  if (Date.now() - lastReload < CHUNK_RELOAD_WINDOW_MS) return;

  event.preventDefault();

  try {
    sessionStorage.setItem(CHUNK_RELOAD_KEY, String(Date.now()));
  } catch {
    // Continue with the reload when storage is unavailable.
  }

  window.location.reload();
});

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Root element was not found.");
}

const router = createBrowserRouter(routes);

createRoot(rootElement).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
