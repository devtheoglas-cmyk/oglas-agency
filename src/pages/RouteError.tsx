import { Link, isRouteErrorResponse, useRouteError } from "react-router-dom";

const errorMessage = (error: unknown): string => {
  if (isRouteErrorResponse(error)) return `${error.status} ${error.statusText}`.trim();
  if (error instanceof Error) return error.message;
  return "The page could not be loaded.";
};

export function RouteError() {
  const error = useRouteError();
  const message = errorMessage(error);
  const isUpdateError = /dynamically imported module|importing a module script|loading chunk/i.test(message);

  return (
    <main className="grid min-h-screen place-items-center bg-dark px-5 py-20 text-white sm:px-8">
      <section className="w-full max-w-[900px] border-t border-white/25 pt-10" aria-labelledby="route-error-title">
        <p className="font-body text-sm font-semibold tracking-[0.14em] text-lime uppercase">
          {isUpdateError ? "Website updated" : "Something went wrong"}
        </p>
        <h1
          className="mt-6 max-w-[12ch] font-display text-[clamp(3rem,8vw,7rem)] leading-[0.9] font-extrabold tracking-[-0.04em]"
          id="route-error-title"
        >
          {isUpdateError ? "Refresh to continue." : "Let’s get you back on track."}
        </h1>
        <p className="mt-8 max-w-[640px] font-body text-base leading-relaxed text-white/70 sm:text-lg">
          {isUpdateError
            ? "A newer version of the Oglas website is available. Refresh the page to load the latest version."
            : "We couldn’t load this page. Refresh it, or return to the homepage and try again."}
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <button
            className="min-h-11 rounded-full bg-white px-7 py-3 font-body text-sm font-semibold text-black transition-colors hover:bg-lime"
            onClick={() => window.location.reload()}
            type="button"
          >
            Refresh page
          </button>
          <Link
            className="inline-flex min-h-11 items-center rounded-full border border-white/30 px-7 py-3 font-body text-sm font-semibold transition-colors hover:border-lime hover:text-lime"
            to="/"
          >
            Return home
          </Link>
        </div>
      </section>
    </main>
  );
}
