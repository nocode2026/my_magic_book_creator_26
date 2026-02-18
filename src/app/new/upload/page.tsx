"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";

interface Character {
  id: string;
  name: string;
  photo: File | null;
  photoPreview?: string;
  photoBase64?: string;
}

export default function UploadPage() {
  const router = useRouter();
  const [ageGroup, setAgeGroup] = useState<string>("");
  const [characters, setCharacters] = useState<Character[]>([
    { id: "1", name: "", photo: null },
  ]);

  useEffect(() => {
    const paymentVerified = sessionStorage.getItem("paymentVerified");
    const storedAge = sessionStorage.getItem("ageGroup");

    if (!paymentVerified) {
      router.push("/new/checkout");
      return;
    }

    if (storedAge) {
      setAgeGroup(storedAge);
    }
  }, [router]);

  const handleCharacterNameChange = (id: string, name: string) => {
    setCharacters(
      characters.map((char) => (char.id === id ? { ...char, name } : char))
    );
  };

  const handlePhotoChange = (id: string, file: File | null) => {
    if (!file) {
      setCharacters(
        characters.map((char) =>
          char.id === id
            ? { ...char, photo: null, photoPreview: undefined, photoBase64: undefined }
            : char
        )
      );
      return;
    }

    const previewUrl = URL.createObjectURL(file);
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      const base64Data = base64String.split(",")[1];

      setCharacters(
        characters.map((char) =>
          char.id === id
            ? { ...char, photo: file, photoPreview: previewUrl, photoBase64: base64Data }
            : char
        )
      );
    };
    reader.readAsDataURL(file);
  };

  const addCharacter = () => {
    setCharacters([
      ...characters,
      { id: Date.now().toString(), name: "", photo: null },
    ]);
  };

  const removeCharacter = (id: string) => {
    if (characters.length > 1) {
      setCharacters(characters.filter((char) => char.id !== id));
    }
  };

  const handleContinue = () => {
    sessionStorage.setItem(
      "bookCharacters",
      JSON.stringify(
        characters.map((c) => ({
          name: c.name,
          photoBase64: c.photoBase64,
        }))
      )
    );
    router.push("/new/generate");
  };

  const isComplete = characters.every((c) => c.name && c.photoBase64);

  return (
    <div className="min-h-screen kid-bg">
      <header className="kid-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/" className="text-xl font-kid text-indigo-900 flex items-center gap-2">
            <span>✨</span> Magiczna Książka
          </Link>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-bold">✓</div>
              <span className="text-sm font-medium text-gray-900">Wiek</span>
            </div>
            <div className="flex-1 h-1 mx-3 bg-blue-600"></div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-bold">✓</div>
              <span className="text-sm font-medium text-gray-900">Opowieść</span>
            </div>
            <div className="flex-1 h-1 mx-3 bg-blue-600"></div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-bold">✓</div>
              <span className="text-sm font-medium text-gray-900">Płatność</span>
            </div>
            <div className="flex-1 h-1 mx-3 bg-blue-600"></div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-bold">4</div>
              <span className="text-sm font-medium text-gray-900">Zdjęcia</span>
            </div>
          </div>
        </div>

        <div className="mb-8">
          <h1 className="text-3xl font-kid text-indigo-900 mb-2 kid-glow">Dodaj postacie</h1>
          <p className="text-indigo-700/80">
            To bezpieczny etap po płatności. Dodaj zdjęcia postaci, aby AI zachowało ich spójny wygląd.
          </p>
        </div>

        <div className="kid-card p-6 mb-10">
          <h2 className="text-lg font-kid text-indigo-900 mb-2">
            Dlaczego zdjęcia dodajesz teraz?
          </h2>
          <p className="text-sm text-indigo-800/80 mb-3">
            Po płatności mamy weryfikację pełnoletności i dane płatnika, co zabezpiecza usługę przed nadużyciami.
            To jedyny moment, w którym prosimy o zdjęcia.
          </p>
          <ul className="text-sm text-indigo-800/80 space-y-2">
            <li>✅ Weryfikacja płatności = osoba dorosła</li>
            <li>✅ Brak anonimowości i pełna odpowiedzialność</li>
            <li>✅ Bezpieczne przetwarzanie zdjęć</li>
          </ul>
        </div>

        <div className="space-y-8 mb-12">
          {characters.map((character, index) => (
            <div key={character.id} className="kid-card p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-kid text-indigo-900">Postać {index + 1}</h3>
                {characters.length > 1 && (
                  <button
                    onClick={() => removeCharacter(character.id)}
                    className="text-rose-600 hover:text-rose-700 text-sm"
                  >
                    Usuń
                  </button>
                )}
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-indigo-900 mb-2">Imię postaci</label>
                  <input
                    type="text"
                    value={character.name}
                    onChange={(e) => handleCharacterNameChange(character.id, e.target.value)}
                    placeholder="np. Zosia, Maks..."
                    className="w-full px-4 py-2 kid-input focus:ring-2 focus:ring-pink-300 focus:border-pink-300"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-indigo-900 mb-2">Zdjęcie postaci</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handlePhotoChange(character.id, e.target.files?.[0] || null)}
                    className="w-full px-4 py-2 kid-input cursor-pointer hover:border-pink-300 transition-colors"
                  />
                </div>
              </div>

              {character.photoPreview && (
                <div className="mt-4">
                  <div className="relative w-full h-64 rounded-2xl overflow-hidden border-4 border-emerald-300 shadow-lg">
                    <img
                      src={character.photoPreview}
                      alt={character.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 right-3 bg-emerald-500 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                      ✓ Gotowe do generowania
                    </div>
                  </div>
                  <p className="text-sm text-indigo-700/80 mt-2 text-center">
                    Zdjęcie zostanie użyte jako baza do spójnych ilustracji.
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {characters.length < 5 && (
          <button
            onClick={addCharacter}
            className="w-full py-3 border-2 border-dashed border-blue-200/70 rounded-2xl text-indigo-700/80 hover:border-pink-300 hover:text-indigo-900 transition-colors mb-8 bg-white/70"
          >
            + Dodaj kolejną postać
          </button>
        )}

        <div className="flex justify-between gap-4">
          <Link href="/new/checkout">
            <Button variant="outline" className="border-blue-200/70 bg-white/80 text-indigo-900 rounded-full">← Wstecz</Button>
          </Link>
          <Button onClick={handleContinue} size="lg" disabled={!isComplete} className="kid-button rounded-full">
            Generuj książkę →
          </Button>
        </div>

        {ageGroup && (
          <p className="text-xs text-indigo-600/70 mt-6 text-center">
            Grupa wiekowa: {ageGroup}
          </p>
        )}
      </div>
    </div>
  );
}
