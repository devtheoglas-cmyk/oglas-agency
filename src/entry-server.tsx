import { renderToPipeableStream } from "react-dom/server";
import { createMemoryRouter, RouterProvider } from "react-router";
import { routes } from "./router";

export async function render(url: string): Promise<string> {
  const memoryRouter = createMemoryRouter(routes, { initialEntries: [url] });

  return new Promise((resolve, reject) => {
    let output = "";
    const stream = renderToPipeableStream(
      <RouterProvider router={memoryRouter} />,
      {
        onAllReady() {
          const writable = {
            write(chunk: string | Uint8Array) {
              output += typeof chunk === "string" ? chunk : new TextDecoder().decode(chunk);
              return true;
            },
            end() {
              resolve(output);
            },
            on() {
              return writable;
            },
          };
          stream.pipe(writable as never);
        },
        onShellError: reject,
        onError(error) {
          console.error(`SSR render error for ${url}:`, error);
        },
      },
    );
  });
}
