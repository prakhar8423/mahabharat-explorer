import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { SectionHeader } from "@/components/SectionHeader";

export function PageShell({ devanagari, title, description, children }) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname]);

  return (
    <main className="mx-auto max-w-7xl px-6 py-16 sm:py-20">
      <div className="animate-fade-up">
        <SectionHeader
          devanagari={devanagari}
          title={title}
          description={description}
        />
        <div className="mt-12">{children}</div>
      </div>
    </main>
  );
}
