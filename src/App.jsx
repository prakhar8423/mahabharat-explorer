import { Route, Routes } from "react-router-dom";
import { useDarkMode } from "@/hooks/useDarkMode";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { PageShell } from "@/components/PageShell";
import { CharacterGrid } from "@/components/CharacterGrid";
import { ParvasAccordion } from "@/components/ParvasAccordion";
import { WarSection } from "@/components/WarSection";
import { GitaSection } from "@/components/GitaSection";
import { QuizSection } from "@/components/QuizSection";

function HomePage() {
  return (
    <main className="animate-fade-up">
      <HeroSection />
    </main>
  );
}

function CharactersPage() {
  return (
    <PageShell
      devanagari="पात्र"
      title="The Characters"
      description="Heroes, kings, and the divine. Search the cast of the epic and open any card to read a full account of their birth, deeds, and fate."
    >
      <CharacterGrid />
    </PageShell>
  );
}

function ParvasPage() {
  return (
    <PageShell
      devanagari="अष्टादश पर्व"
      title="The Eighteen Parvas"
      description="The Mahabharata is told across eighteen books. Expand each to read its summary, key events, and approximate length."
    >
      <ParvasAccordion />
    </PageShell>
  );
}

function WarPage() {
  return (
    <PageShell
      devanagari="कुरुक्षेत्र युद्ध"
      title="The War of Kurukshetra"
      description="Eighteen akshauhinis met on the field of Kurukshetra for eighteen days. Compare the two armies and follow the war day by day."
    >
      <WarSection />
    </PageShell>
  );
}

function GitaPage() {
  return (
    <PageShell
      devanagari="भगवद्गीता"
      title="The Bhagavad Gita"
      description="Between the two armies, Krishna answers Arjuna's despair with a discourse on duty, the soul, action, devotion, and liberation."
    >
      <GitaSection />
    </PageShell>
  );
}

function QuizPage() {
  return (
    <PageShell
      devanagari="ज्ञान परीक्षा"
      title="Knowledge Quiz"
      description="Ten questions drawn at random from a bank of thirty. Answer each, learn from the explanations, and see your final score."
    >
      <QuizSection />
    </PageShell>
  );
}

function NotFoundPage() {
  return (
    <PageShell
      title="Page Not Found"
      description="This path is not part of the epic. Return to the beginning to continue your journey."
    >
      <div className="text-center" />
    </PageShell>
  );
}

export default function App() {
  const { isDark, toggle } = useDarkMode();

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar isDark={isDark} onToggleTheme={toggle} />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/characters" element={<CharactersPage />} />
          <Route path="/parvas" element={<ParvasPage />} />
          <Route path="/war" element={<WarPage />} />
          <Route path="/gita" element={<GitaPage />} />
          <Route path="/quiz" element={<QuizPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}
