import { useEffect } from "react";

import { Hero } from "./components/Hero";
import { ProblemsSection } from "./components/ProblemsSection";
import { SolutionSection } from "./components/SolutionSection";
import { DemoSection } from "./components/DemoSection";
import { HowItWorksSection } from "./components/HowItWorksSection";
import { IntegrationsSection } from "./components/IntegrationsSection";
import { FinalCTA } from "./components/FinalCTA";
import { DemoPage } from "./pages/DemoPage";

export default function App() {
  useEffect(() => {
    const win = window as any;

    if (win.Cal?.loaded) return;

    (function (C: any, A: string, L: string) {
      const p = function (a: any, ar: IArguments) {
        a.q.push(ar);
      };

      const d = C.document;

      C.Cal =
        C.Cal ||
        function () {
          const cal = C.Cal;
          const ar = arguments;

          if (!cal.loaded) {
            cal.ns = {};
            cal.q = cal.q || [];
            d.head.appendChild(d.createElement("script")).src = A;
            cal.loaded = true;
          }

          if (ar[0] === L) {
            const api: any = function () {
              p(api, arguments);
            };

            const namespace = ar[1];
            api.q = api.q || [];

            if (typeof namespace === "string") {
              cal.ns[namespace] = cal.ns[namespace] || api;
              p(cal.ns[namespace], ar);
              p(cal, ["initNamespace", namespace] as any);
            } else {
              p(cal, ar);
            }

            return;
          }

          p(cal, ar);
        };
    })(window, "https://app.cal.com/embed/embed.js", "init");

    win.Cal("init", "30min", {
      origin: "https://app.cal.com",
    });

    win.Cal.ns["30min"]("ui", {
      hideEventTypeDetails: false,
      layout: "month_view",
    });
  }, []);

  const currentUrl = window.location.href;
  const path = window.location.pathname;
  const params = new URLSearchParams(window.location.search);
  const previewRoute = params.get("preview-route");

  const isDemoPage =
    path === "/demo" ||
    currentUrl.includes("/demo") ||
    previewRoute === "/demo" ||
    previewRoute === "%2Fdemo";

  if (isDemoPage) {
    return <DemoPage />;
  }

  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <ProblemsSection />
      <SolutionSection />
      <DemoSection />
      <HowItWorksSection />
      <IntegrationsSection />
      <FinalCTA />
    </div>
  );
}