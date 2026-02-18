"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NewBookPage() {
  const router = useRouter();
  const [selectedAge, setSelectedAge] = useState<string | null>(null);

  const ageGroups = [
    { id: "0-2", label: "0–2 lata", emoji: "👶" },
    { id: "3-5", label: "3–5 lat", emoji: "🧒" },
    { id: "6-9", label: "6–9 lat", emoji: "👦" },
    { id: "10+", label: "10+ lat", emoji: "🧑" },
  ];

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

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Title */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-kid text-indigo-900 mb-4 kid-glow">
            Stwórz spersonalizowaną książkę dla dzieci
          </h1>
          <p className="text-lg text-indigo-700/80">
            Najpierw wybierz grupę wiekową Twojego dziecka
          </p>
        </div>

        {/* Age Selection */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {ageGroups.map((age) => (
            <button
              key={age.id}
              onClick={() => setSelectedAge(age.id)}
              className={`p-6 rounded-2xl border-2 transition-all kid-border bg-white/80 hover:translate-y-[-1px] ${
                selectedAge === age.id
                  ? "border-pink-300/80 bg-white"
                  : "border-blue-200/70 hover:border-pink-200/80"
              }`}
            >
              <div className="text-4xl mb-2">{age.emoji}</div>
              <div className="font-semibold text-indigo-900">{age.label}</div>
            </button>
          ))}
        </div>

        {/* Why We Ask */}
        <div className="kid-card p-6 mb-10">
          <h2 className="text-lg font-kid text-indigo-900 mb-2">
            Dlaczego pytamy o wiek?
          </h2>
          <p className="text-sm text-indigo-800/80 mb-3">
            Dzięki temu dostosowujemy poziom języka, długość historii i tematykę do możliwości dziecka.
            To jedyna informacja potrzebna na tym etapie i nie jest danymi wrażliwymi.
          </p>
          <ul className="text-sm text-indigo-800/80 space-y-2">
            <li>✅ Lepsze dopasowanie treści do wieku</li>
            <li>✅ Brak danych osobowych</li>
            <li>✅ Szybszy start bez logowania</li>
          </ul>
        </div>

        {/* Next Button */}
        <div className="flex justify-center gap-4">
          <Link href="/">
            <Button variant="outline" className="border-blue-200/70 bg-white/80 text-indigo-900 rounded-full">
              Anuluj
            </Button>
          </Link>
          {selectedAge && (
            <Button
              size="lg"
              className="kid-button rounded-full"
              onClick={() => {
                sessionStorage.setItem("ageGroup", selectedAge);
                router.push("/new/story");
              }}
            >
              Dalej →
            </Button>
          )}
        </div>

        {selectedAge === null && (
          <p className="text-center text-gray-500 mt-8">
            Wybierz grupę wiekową aby kontynuować
          </p>
        )}
      </div>
    </div>
  );
}
