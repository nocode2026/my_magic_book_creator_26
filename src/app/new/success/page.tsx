"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function SuccessPage() {
  const router = useRouter();
  const [userEmail, setUserEmail] = useState<string>("");
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(true);
  const [pdfReady, setPdfReady] = useState(false);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    // Verify we have edited content
    const editedStory = sessionStorage.getItem("editedStory");
    const email = sessionStorage.getItem("userEmail");

    if (!editedStory) {
      // No edited content - redirect back
      router.push("/new/edit");
      return;
    }

    if (email) {
      setUserEmail(email);
    }

    // Simulate PDF generation
    generatePDF();
  }, [router]);

  const generatePDF = async () => {
    try {
      // Simulate PDF generation delay (2-3 seconds)
      await new Promise(resolve => setTimeout(resolve, 3000));

      // TODO: Implement actual PDF generation
      // - Use pdf-lib or puppeteer
      // - Insert story text and images
      // - Format as 24-page book
      // - Save to blob/file
      // - Send via email (Supabase Edge Functions or SendGrid)

      setPdfReady(true);
      setIsGeneratingPDF(false);
    } catch (err) {
      console.error("PDF generation error:", err);
      setError("Nie udało się wygenerować PDF. Spróbuj ponownie.");
      setIsGeneratingPDF(false);
    }
  };

  const handleDownloadPDF = () => {
    // TODO: Trigger actual PDF download
    alert("Pobieranie PDF - wkrótce dostępne!");
  };

  const handleCreateAnother = () => {
    // Clear sessionStorage and start fresh
    sessionStorage.clear();
    router.push("/new");
  };

  if (isGeneratingPDF) {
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

        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
          <div className="text-6xl mb-6 animate-pulse">📄</div>
          <h1 className="text-3xl font-kid text-indigo-900 mb-4 kid-glow">
            Generuję Twój PDF...
          </h1>
          <p className="text-indigo-700/80 mb-8">
            Tworzymy profesjonalny plik PDF z Twoją książką. To potrwa jeszcze chwilę.
          </p>

          <div className="inline-block animate-spin text-4xl mb-8">⏳</div>

          <div className="kid-card p-6 text-left max-w-md mx-auto">
            <h3 className="font-kid text-indigo-900 mb-3">Co się dzieje?</h3>
            <ul className="space-y-2 text-sm text-indigo-800/80">
              <li>📝 Formatuję tekst na 24 stronach</li>
              <li>🎨 Wstawiam ilustracje</li>
              <li>🔧 Optymalizuję jakość PDF</li>
              <li>📧 Przygotowuję email z linkiem</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen kid-bg">
        <header className="kid-header">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <Link href="/" className="text-xl font-kid text-indigo-900 flex items-center gap-2">
              <span>✨</span> Magiczna Książka
            </Link>
          </div>
        </header>

        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
          <div className="text-6xl mb-6">❌</div>
          <h1 className="text-3xl font-kid text-indigo-900 mb-4 kid-glow">
            Coś poszło nie tak
          </h1>
          <p className="text-indigo-700/80 mb-8">{error}</p>
          
          <div className="flex gap-4 justify-center">
            <Link href="/new/edit">
              <Button variant="outline" size="lg" className="border-blue-200/70 bg-white/80 text-indigo-900 rounded-full">
                ← Wróć do edytora
              </Button>
            </Link>
            <Button onClick={generatePDF} size="lg" className="kid-button rounded-full">
              🔄 Spróbuj ponownie
            </Button>
          </div>
        </div>
      </div>
    );
  }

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

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Success Message */}
        <div className="text-center mb-12">
          <div className="text-8xl mb-6 animate-bounce">🎉</div>
          <h1 className="text-4xl font-kid text-indigo-900 mb-4 kid-glow">
            Twoja książka jest gotowa!
          </h1>
          <p className="text-lg text-indigo-700/80">
            Gratulacje! Stworzyłeś swoją unikalną, spersonalizowaną książkę dla dzieci.
          </p>
        </div>

        {/* Download Card */}
        <div className="kid-card p-8 mb-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="text-6xl">📖</div>
            <div className="flex-1">
              <h2 className="text-xl font-kid text-indigo-900 mb-1">
                Twoja książka (PDF)
              </h2>
              <p className="text-sm text-indigo-700/80">
                20 stron • Spersonalizowana opowieść • Ilustracje
              </p>
            </div>
          </div>

          <Button
            onClick={handleDownloadPDF}
            size="lg"
            className="w-full mb-4 kid-button rounded-full"
          >
            📥 Pobierz PDF
          </Button>

          {userEmail && (
            <div className="bg-white/80 rounded-2xl p-4 border border-blue-200/70">
              <p className="text-sm text-indigo-800/80">
                📧 Link do pobrania został wysłany na: <strong>{userEmail}</strong>
              </p>
            </div>
          )}
        </div>

        {/* What's Next */}
        <div className="kid-card p-6 mb-8">
          <h3 className="font-kid text-indigo-900 mb-3">Co teraz?</h3>
          <ul className="space-y-2 text-sm text-indigo-800/80">
            <li>✅ Pobierz PDF i otwórz w dowolnej przeglądarce PDF</li>
            <li>✅ Wydrukuj książkę w domu lub w drukarni</li>
            <li>✅ Udostępnij link znajomym i rodzinie</li>
            <li>✅ Stwórz kolejną książkę z innymi bohaterami!</li>
          </ul>
        </div>

        {/* Share */}
        <div className="text-center mb-8">
          <p className="text-indigo-700/80 mb-4">Podoba Ci się efekt? Podziel się z innymi!</p>
          <div className="flex gap-3 justify-center">
            <Button variant="outline" size="sm" className="border-blue-200/70 bg-white/80 text-indigo-900 rounded-full">
              📱 Facebook
            </Button>
            <Button variant="outline" size="sm" className="border-blue-200/70 bg-white/80 text-indigo-900 rounded-full">
              🐦 Twitter
            </Button>
            <Button variant="outline" size="sm" className="border-blue-200/70 bg-white/80 text-indigo-900 rounded-full">
              📧 Email
            </Button>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button
            onClick={handleCreateAnother}
            size="lg"
            variant="outline"
            className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50"
          >
            ✨ Stwórz kolejną książkę
          <Button
            onClick={handleCreateAnother}
            size="lg"
            className="kid-button rounded-full"
          >
          <p>Masz pytania? Skontaktuj się z nami: <a href="mailto:kontakt@magicznaksiazkadladzieci.pl" className="text-blue-600 underline">kontakt@magicznaksiazkadladzieci.pl</a></p>
        </div>
      </div>
    </div>
  );
}
