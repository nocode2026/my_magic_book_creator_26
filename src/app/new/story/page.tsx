"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const THEMES = [
  { id: "birthday", label: "Urodziny", emoji: "🎂" },
  { id: "christmas", label: "Boże Narodzenie", emoji: "🎄" },
  { id: "adventure", label: "Przygoda", emoji: "🗺️" },
  { id: "educational", label: "Edukacyjne", emoji: "📚" },
  { id: "fantasy", label: "Fantasy", emoji: "🐉" },
  { id: "activity", label: "Aktywności", emoji: "⚽" },
];

const SUBJECTS: Record<string, { id: string; label: string; emoji: string }[]> = {
  birthday: [
    { id: "birthday-party", label: "Przyjęcie urodzinowe", emoji: "🎉" },
    { id: "magic-cake", label: "Magiczny tort", emoji: "🎂" },
    { id: "presents", label: "Niespodzianki", emoji: "🎁" },
  ],
  christmas: [
    { id: "santa", label: "Święty Mikołaj", emoji: "🎅" },
    { id: "reindeer", label: "Renifery", emoji: "🦌" },
    { id: "snowfall", label: "Śnieżyca", emoji: "❄️" },
  ],
  adventure: [
    { id: "dinosaurs", label: "Dinozaury", emoji: "🦕" },
    { id: "camping", label: "Kemping", emoji: "⛺" },
    { id: "jungle", label: "Dżungla", emoji: "🌴" },
  ],
  educational: [
    { id: "seasons", label: "Pory roku", emoji: "🌍" },
    { id: "animals", label: "Zwierzęta", emoji: "🦁" },
    { id: "space", label: "Kosmos", emoji: "🚀" },
  ],
  fantasy: [
    { id: "unicorns", label: "Jednorożce", emoji: "🦄" },
    { id: "mermaids", label: "Syreny", emoji: "🧜‍♀️" },
    { id: "dragons", label: "Smoki", emoji: "🐉" },
  ],
  activity: [
    { id: "sports", label: "Sport", emoji: "⚽" },
    { id: "dancing", label: "Taniec", emoji: "💃" },
    { id: "swimming", label: "Pływanie", emoji: "🏊" },
  ],
};

const STYLES = [
  { id: "3d-animation", label: "Animacja 3D", emoji: "🎬" },
  { id: "watercolor", label: "Akwarela", emoji: "🎨" },
  { id: "geometric", label: "Geometryczny", emoji: "🔷" },
  { id: "cartoon", label: "Kreskówka", emoji: "😄" },
];

export default function StoryPage() {
  const router = useRouter();
  const [selectedTheme, setSelectedTheme] = useState<string | null>(null);
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const [selectedStyle, setSelectedStyle] = useState<string | null>(null);

  const handleContinue = () => {
    if (selectedTheme && selectedSubject && selectedStyle) {
      sessionStorage.setItem("theme", selectedTheme);
      sessionStorage.setItem("subject", selectedSubject);
      sessionStorage.setItem("style", selectedStyle);
      router.push("/new/preview");
    }
  };

  const isComplete = selectedTheme && selectedSubject && selectedStyle;

  return (
    <div className="min-h-screen kid-bg">
      {/* Header */}
      <header className="kid-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/" className="text-xl font-kid text-indigo-900 flex items-center gap-2">
            <span>✨</span> Magiczna Książka
          </Link>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Title */}
        <div className="mb-12">
          <h1 className="text-3xl font-kid text-indigo-900 mb-2 kid-glow">
            Wybierz temat i styl
          </h1>
          <p className="text-indigo-700/80">
            Wybierz temat, przedmiot i styl ilustracji dla Twojej książki.
          </p>
        </div>

        {/* Theme Selection */}
        <div className="mb-12">
          <h2 className="text-xl font-kid text-indigo-900 mb-4">Temat</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {THEMES.map((theme) => (
              <button
                key={theme.id}
                onClick={() => {
                  setSelectedTheme(theme.id);
                  setSelectedSubject(null);
                }}
                className={`p-4 rounded-2xl border-2 transition-all text-left kid-border bg-white/80 hover:translate-y-[-1px] ${
                  selectedTheme === theme.id
                    ? "border-pink-300/80 bg-white"
                    : "border-blue-200/70 hover:border-pink-200/80"
                }`}
              >
                <div className="text-2xl mb-1">{theme.emoji}</div>
                <div className="font-medium text-sm text-indigo-900">{theme.label}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Subject Selection */}
        {selectedTheme && (
          <div className="mb-12">
            <h2 className="text-xl font-kid text-indigo-900 mb-4">
              Przedmiot
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {SUBJECTS[selectedTheme].map((subject) => (
                <button
                  key={subject.id}
                  onClick={() => setSelectedSubject(subject.id)}
                  className={`p-4 rounded-2xl border-2 transition-all text-left kid-border bg-white/80 hover:translate-y-[-1px] ${
                    selectedSubject === subject.id
                      ? "border-pink-300/80 bg-white"
                      : "border-blue-200/70 hover:border-pink-200/80"
                  }`}
                >
                  <div className="text-2xl mb-1">{subject.emoji}</div>
                  <div className="font-medium text-sm text-indigo-900">{subject.label}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Why This Step */}
        <div className="kid-card p-6 mb-8">
          <h2 className="text-lg font-kid text-indigo-900 mb-2">
            Dlaczego wybieramy temat i styl teraz?
          </h2>
          <p className="text-sm text-indigo-800/80 mb-3">
            Najpierw ustalamy klimat i kierunek opowieści. Dzięki temu historia i ilustracje
            będą spójne, a zdjęcia postaci dodasz dopiero po płatności dla bezpieczeństwa.
          </p>
          <ul className="text-sm text-indigo-800/80 space-y-2">
            <li>✅ Spójna fabuła i styl ilustracji</li>
            <li>✅ Brak danych wrażliwych na tym etapie</li>
            <li>✅ Szybki podgląd zanim zapłacisz</li>
          </ul>
        </div>

        {/* Style Selection */}
        {selectedSubject && (
          <div className="mb-12">
            <h2 className="text-xl font-kid text-indigo-900 mb-4">
              Styl ilustracji
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {STYLES.map((style) => (
                <button
                  key={style.id}
                  onClick={() => setSelectedStyle(style.id)}
                  className={`p-4 rounded-2xl border-2 transition-all text-left kid-border bg-white/80 hover:translate-y-[-1px] ${
                    selectedStyle === style.id
                      ? "border-pink-300/80 bg-white"
                      : "border-blue-200/70 hover:border-pink-200/80"
                  }`}
                >
                  <div className="text-2xl mb-1">{style.emoji}</div>
                  <div className="font-medium text-sm text-indigo-900">{style.label}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex justify-between gap-4">
          <Link href="/new">
            <Button variant="outline" className="border-blue-200/70 bg-white/80 text-indigo-900 rounded-full">
              ← Wstecz
            </Button>
          </Link>
          <Button
            onClick={handleContinue}
            size="lg"
            disabled={!isComplete}
            className="kid-button rounded-full"
          >
            Podgląd →
          </Button>
        </div>
      </div>
    </div>
  );
}
