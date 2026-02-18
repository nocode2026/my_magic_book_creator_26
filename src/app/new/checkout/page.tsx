"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function CheckoutPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: "",
    name: "",
  });

  const [isAdultConfirmed, setIsAdultConfirmed] = useState(false);
  const [isTermsAccepted, setIsTermsAccepted] = useState(false);

  const [isProcessing, setIsProcessing] = useState(false);
  const price = 29.99; // Tylko PDF na razie

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Store user data
    sessionStorage.setItem("userEmail", formData.email);
    sessionStorage.setItem("userName", formData.name);
    
    // ===== TEST MODE: Simulate payment verification =====
    sessionStorage.setItem("paymentVerified", "true");
    sessionStorage.setItem("paymentId", `test_${Date.now()}`);

    // Redirect to secure photo upload step
    setTimeout(() => {
      router.push("/new/upload");
    }, 800);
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

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Title */}
        <div className="mb-12 text-center">
          <h1 className="text-3xl font-kid text-indigo-900 mb-2 kid-glow">
            Finalizuj zamówienie
          </h1>
          <p className="text-indigo-700/80">
            Zapłać za swoją spersonalizowaną książkę
          </p>
        </div>

        <div className="kid-card p-6 mb-8">
          <h2 className="text-lg font-kid text-indigo-900 mb-2">
            Dlaczego płatność przed zdjęciami?
          </h2>
          <p className="text-sm text-indigo-800/80 mb-3">
            To nasz kluczowy mechanizm bezpieczeństwa. Płatność weryfikuje, że użytkownik jest osobą dorosłą
            i pozwala nam zapobiegać nadużyciom z wykorzystaniem zdjęć dzieci.
          </p>
          <ul className="text-sm text-indigo-800/80 space-y-2">
            <li>✅ Weryfikacja pełnoletności poprzez kartę płatniczą</li>
            <li>✅ Brak anonimowości - odpowiedzialność prawna</li>
            <li>✅ Pełny audyt i możliwość blokady nadużyć</li>
          </ul>
        </div>

        {/* Product Summary */}
        <div className="kid-card p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <div className="text-5xl">📖</div>
              <div>
                <h3 className="text-lg font-kid text-indigo-900">eBook PDF - Książka dla dzieci</h3>
                <p className="text-sm text-indigo-700/80">20 stron (okładki + 17 stron opowieści + dedykacja)</p>
                <p className="text-xs text-amber-600 font-semibold mt-1">🚀 TRYB TESTOWY - Płatności wyłączone</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold text-indigo-600 line-through opacity-50">29,99 zł</p>
              <p className="text-sm text-emerald-600 font-semibold">DARMOWE (test)</p>
            </div>
          </div>
          
          <div className="border-t border-blue-200 pt-4 mt-4">
            <h4 className="font-kid text-indigo-900 mb-2">✨ Co się stanie (tryb testowy):</h4>
            <ul className="text-sm text-indigo-800/80 space-y-1">
              <li>✅ Przejdziesz do edytora z przykładową opowieścią</li>
              <li>✅ Będziesz mógł edytować treść wszystkich 24 stron</li>
              <li>✅ Zobaczysz interfejs zarządzania ilustracjami</li>
              <li>⏭️ Generowanie PDF - w kolejnej wersji</li>
            </ul>
          </div>
        </div>

        {/* Payment Form */}
        <div className="kid-card p-8 mb-8">
          <h2 className="text-xl font-kid text-indigo-900 mb-6">Dane do zamówienia</h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email * (opcjonalny w trybie testowym)
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                placeholder="twoj@email.com"
                className="w-full px-4 py-3 kid-input focus:ring-2 focus:ring-pink-300 focus:border-pink-300 transition-colors"
              />
              <p className="text-xs text-indigo-600/70 mt-1">W trybie testowym email nie jest wysyłany</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Imię i nazwisko *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                placeholder="Jan Kowalski"
                className="w-full px-4 py-3 kid-input focus:ring-2 focus:ring-pink-300 focus:border-pink-300 transition-colors"
              />
            </div>

            <div className="bg-white/80 border border-blue-200/70 rounded-2xl p-4">
              <label className="flex items-start gap-3 text-sm text-indigo-800/80">
                <input
                  type="checkbox"
                  checked={isAdultConfirmed}
                  onChange={(e) => setIsAdultConfirmed(e.target.checked)}
                  className="mt-1"
                />
                <span>
                  Oświadczam, że jestem osobą pełnoletnią i opiekunem prawnym dziecka.
                  To zabezpiecza usługę przed nadużyciami.
                </span>
              </label>
              <label className="flex items-start gap-3 text-sm text-indigo-800/80 mt-3">
                <input
                  type="checkbox"
                  checked={isTermsAccepted}
                  onChange={(e) => setIsTermsAccepted(e.target.checked)}
                  className="mt-1"
                />
                <span>
                  Akceptuję regulamin i politykę prywatności oraz potwierdzam, że mam zgodę na użycie zdjęć.
                </span>
              </label>
            </div>

            <div className="border-t border-gray-200 pt-6 mt-6">
              <div className="flex justify-between items-center mb-6">
                <span className="text-lg font-kid text-indigo-900">Tryb:</span>
                <span className="text-2xl font-bold text-emerald-600">🚀 TESTOWY</span>
              </div>

              <Button
                type="submit"
                disabled={
                  isProcessing ||
                  !formData.email ||
                  !formData.name ||
                  !isAdultConfirmed ||
                  !isTermsAccepted
                }
                size="lg"
                className="w-full text-lg py-6 kid-button rounded-full"
              >
                {isProcessing ? (
                  <>
                    <span className="animate-spin mr-2">⏳</span>
                    Przechodzę do dodania zdjęć...
                  </>
                ) : (
                  <>
                    💳 Zapłać i dodaj zdjęcia postaci
                  </>
                )}
              </Button>

              <p className="text-xs text-center text-indigo-600/70 mt-4">
                Tryb testowy: płatność jest symulowana. Po weryfikacji przejdziesz do dodania zdjęć postaci.
              </p>
            </div>
          </form>
        </div>

        {/* Back Button */}
        <Link href="/new/preview">
          <Button variant="outline" className="w-full border-blue-200/70 bg-white/80 text-indigo-900 rounded-full">
            ← Wróć do podglądu
          </Button>
        </Link>
      </div>
    </div>
  );
}
