import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import PageTransition from "@/components/common/PageTransition/PageTransition.jsx";
import CookieConsent from "@/components/cookies/CookieConsent/CookieConsent.jsx";
import Footer from "@/components/layout/Footer/Footer.jsx";
import Header from "@/components/layout/Header/Header.jsx";
import NotFoundPage from "@/components/pages/NotFoundPage/NotFoundPage.jsx";
import { CookieConsentProvider } from "@/context/CookieConsentContext.jsx";
import { SEO_PAGES } from "@/data/seo.js";
import { reportLovableError } from "../lib/lovable-error-reporting";

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <section className="pgt-section bg-slate" style={{ textAlign: "center", padding: "5.5rem 0" }}>
      <div className="pgt-container" style={{ maxWidth: "42rem" }}>
        <h1 className="pgt-h2">This page didn't load</h1>
        <p className="pgt-lead" style={{ margin: "0 auto 1.75rem" }}>
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div
          style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0.75rem" }}
        >
          <button
            className="btn btn-royal"
            onClick={() => {
              router.invalidate();
              reset();
            }}
          >
            Try again
          </button>
          <a href="/" className="btn btn-outline-royal">
            Go home
          </a>
        </div>
      </div>
    </section>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    // Each content route sets its own head(). Never add og:image or twitter:image here:
    // every page without its own would inherit the root's preview image.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: SEO_PAGES.home.title },
      { name: "description", content: SEO_PAGES.home.description },
      { name: "author", content: "Precious General Trading FZC" },
      { property: "og:title", content: SEO_PAGES.home.title },
      { property: "og:description", content: SEO_PAGES.home.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", type: "image/png", href: "/favicon.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundPage,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <CookieConsentProvider>
        <Header />
        <main style={{ flexGrow: 1 }}>
          <PageTransition>
            <Outlet />
          </PageTransition>
        </main>
        <Footer />
        <CookieConsent />
      </CookieConsentProvider>
    </QueryClientProvider>
  );
}
