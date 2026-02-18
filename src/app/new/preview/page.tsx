"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function PreviewPage() {
  const router = useRouter();
  const [bookTitle, setBookTitle] = useState("Twoja Magiczna Przygoda");
  const [ageGroup, setAgeGroup] = useState<string>("");
  const [theme, setTheme] = useState<string>("");
  const [subject, setSubject] = useState<string>("");
  const [style, setStyle] = useState<string>("");

  // Load data from sessionStorage
  useEffect(() => {
    const storedAge = sessionStorage.getItem("ageGroup");
    const storedTheme = sessionStorage.getItem("theme");
    const storedSubject = sessionStorage.getItem("subject");
    const storedStyle = sessionStorage.getItem("style");

    if (storedAge) setAgeGroup(storedAge);
    if (storedTheme) setTheme(storedTheme);
    if (storedSubject) setSubject(storedSubject);
    if (storedStyle) setStyle(storedStyle);
  }, []);

  const handleProceed = () => {
    router.push("/new/checkout");
  };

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
        <div className="mb-12 text-center">
          <h1 className="text-3xl font-kid text-indigo-900 mb-2 kid-glow">
            Podgląd Twojej książki
          </h1>
          <p className="text-indigo-700/80">
            Sprawdź szczegóły swojej spersonalizowanej książki przed przejściem do zamówienia
          </p>
        </div>

        {/* Book Preview Card */}
        <div className="kid-card p-8 mb-8">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Book Cover Mockup */}
            <div className="flex items-center justify-center">
              <div className="w-full max-w-sm aspect-3/4 bg-linear-to-br from-pink-400 via-purple-400 to-amber-300 rounded-3xl shadow-2xl flex items-center justify-center kid-border">
                <div className="text-center text-white p-8">
                  <div className="text-6xl mb-4">📖</div>
                  <h2 className="text-2xl font-kid mb-2">{bookTitle || "Twoja książka"}</h2>
                  <p className="text-sm opacity-90">20 stron magii</p>
                </div>
              </div>
            </div>

            {/* Book Details */}
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-kid text-indigo-900 mb-6">Szczegóły książki</h3>
              </div>

              <div className="space-y-4">
                <div className="p-4 bg-white/80 rounded-2xl kid-border">
                  <label className="text-sm font-medium text-gray-600 block mb-1">
                    📚 Format
                  </label>
                  <p className="font-semibold text-indigo-900">20 stron • eBook PDF</p>
                </div>

                <div className="p-4 bg-white/80 rounded-2xl kid-border">
                  <label className="text-sm font-medium text-gray-600 block mb-1">
                    🎂 Wiek dziecka
                  </label>
                  <p className="font-semibold text-indigo-900">{ageGroup || "..."}</p>
                </div>

                <div className="p-4 bg-white/80 rounded-2xl kid-border">
                  <label className="text-sm font-medium text-gray-600 block mb-1">
                    🎨 Styl ilustracji
                  </label>
                  <p className="font-semibold text-indigo-900">{style || "..."}</p>
                </div>

                <div className="p-4 bg-white/80 rounded-2xl kid-border">
                  <label className="text-sm font-medium text-gray-600 block mb-1">
                    📖 Temat i przedmiot
                  </label>
                  <p className="font-semibold text-indigo-900">
                    {theme && subject ? `${theme} - ${subject}` : "..."}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Important: Photo Upload After Payment */}
        <div className="kid-card p-6 mb-8">
          <div className="flex items-start gap-4">
            <div className="text-4xl">🔒</div>
            <div>
              <h3 className="font-kid text-indigo-900 mb-2 text-lg">
                📸 Zdjęcia postaci dodasz PO opłaceniu
              </h3>
              <p className="text-sm text-indigo-800/80 mb-3">
                W celu zapewnienia bezpieczeństwa, upload zdjęć dziecka jest dostępny dopiero po weryfikacji płatności.
              </p>
              <ul className="text-sm text-indigo-800/80 space-y-2">
                <li>✅ <strong>Krok 1:</strong> Opłać zamówienie (29,99 zł)</li>
                <li>✅ <strong>Krok 2:</strong> Dodaj zdjęcia postaci (1-5 osób)</li>
                <li>✅ <strong>Krok 3:</strong> AI wygeneruje spersonalizowane ilustracje</li>
                <li>✅ <strong>Krok 4:</strong> Edycja i pobranie PDF</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Info Box */}
        <div className="kid-card p-6 mb-8">
          <div className="flex items-start gap-4">
            <div className="text-3xl">✨</div>
            <div>
              <h3 className="font-kid text-indigo-900 mb-2">
                Co jest w cenie?
              </h3>
              <ul className="text-sm text-indigo-800/80 space-y-2">
                <li>📖 <strong>20-stronicowa książka</strong> w formacie PDF</li>
                <li>🎨 <strong>17 spersonalizowanych ilustracji</strong> wygenerowanych przez AI</li>
                <li>✏️ <strong>Pełna edycja tekstu i obrazków</strong> przed pobraniem</li>
                <li>📧 <strong>Natychmiastowe dostarczenie</strong> na email</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Pricing */}
        <div className="kid-card p-8 mb-8 text-center">
          <div className="mb-4">
            <div className="text-5xl mb-3">💎</div>
            <h3 className="text-2xl font-kid text-indigo-900 mb-2">
              Cena: 29,99 zł
            </h3>
            <p className="text-indigo-700/80 text-sm">
              Jednorazowa płatność • Natychmiastowa dostawa • Pełna edycja
            </p>
          </div>
          <div className="flex items-center justify-center gap-3 text-sm text-indigo-800/80 mb-4">
            <span className="flex items-center gap-1">
              ✅ 20 stron
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              ✅ 17 ilustracji AI
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              ✅ Format PDF
            </span>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex gap-4">
          <Link href="/new/story" className="flex-1">
            <Button variant="outline" className="w-full border-blue-200/70 bg-white/80 text-indigo-900 rounded-full" size="lg">
              ← Wstecz
            </Button>
          </Link>
          <Button
            onClick={handleProceed}
            size="lg"
            disabled={!ageGroup || !theme || !subject || !style}
            className="flex-1 kid-button rounded-full"
          >
            Zapłać i kontynuuj →
          </Button>
        </div>
      </div>
    </div>
  );
}
