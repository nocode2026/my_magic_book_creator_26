"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";

interface Character {
  name: string;
  photoBase64?: string;
}

export default function GeneratePage() {
  const router = useRouter();
  const [generationStatus, setGenerationStatus] = useState<"loading" | "generating-story" | "generating-images" | "complete" | "error">("loading");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [progress, setProgress] = useState(0);
  const [generatedStory, setGeneratedStory] = useState<string>("");

  useEffect(() => {
    // Verify payment was made
    const paymentVerified = sessionStorage.getItem("paymentVerified");
    const paymentId = sessionStorage.getItem("paymentId");

    if (!paymentVerified || !paymentId) {
      router.push("/new/checkout");
      return;
    }

    // Load book parameters
    const charactersStr = sessionStorage.getItem("bookCharacters");
    const ageGroup = sessionStorage.getItem("ageGroup");
    const theme = sessionStorage.getItem("theme");
    const subject = sessionStorage.getItem("subject");
    const style = sessionStorage.getItem("style");

    if (!charactersStr || !ageGroup || !theme || !subject || !style) {
      setGenerationStatus("error");
      setErrorMessage("Brakuje danych o książce. Spróbuj ponownie od początku.");
      return;
    }

    const characters: Character[] = JSON.parse(charactersStr);
    const characterNames = characters.map(c => c.name);

    // Start generation
    generateBook(characterNames, ageGroup, theme, subject, style);
  }, [router]);

  const generateBook = async (
    characterNames: string[],
    ageGroup: string,
    theme: string,
    subject: string,
    style: string
  ) => {
    try {
      // Load character photos (base64)
      const charactersStr = sessionStorage.getItem("bookCharacters");
      const characters = charactersStr ? JSON.parse(charactersStr) : [];
      const mainCharacterPhoto = characters[0]?.photoBase64 || "";

      if (!mainCharacterPhoto) {
        throw new Error("No character photo found");
      }

      // Step 1: Generate story text
      setGenerationStatus("generating-story");
      setProgress(10);

      const response = await fetch("/api/books/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          characterNames,
          ageGroup,
          theme,
          subject,
          style,
        }),
      });

      setProgress(40);

      if (!response.ok) {
        throw new Error("Failed to generate story");
      }

      const data = await response.json();
      const story = data.story;

      setGeneratedStory(story);
      setProgress(50);

      // Store generated story
      sessionStorage.setItem("generatedStory", story);

      // Step 2: Generate sample illustrations (first 3 pages)
      setGenerationStatus("generating-images");
      setProgress(55);

      // Split story into sentences for 17 pages
      const sentences = story.match(/[^.!?]+[.!?]+/g) || [];
      const sentencesPerPage = Math.ceil(sentences.length / 17);

      const imagePrompts: any[] = [];

      // Generate first 3 sample images to show user
      for (let i = 0; i < Math.min(3, 17); i++) {
        try {
          const startIdx = i * sentencesPerPage;
          const pageSentences = sentences.slice(startIdx, startIdx + Math.min(3, sentencesPerPage));
          const pageExcerpt = pageSentences.join(" ").substring(0, 200);

          const scenePrompt = `Strona ${i + 1} opowieści: ${pageExcerpt}`;

          const imgResponse = await fetch("/api/generate-image", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              prompt: scenePrompt,
              referenceImageBase64: mainCharacterPhoto,
              style: style,
            }),
          });

          const imgData = await imgResponse.json();

          imagePrompts.push({
            page: i + 1,
            prompt: scenePrompt,
            url: imgData.success ? imgData.imageUrl : "",
          });

          setProgress(55 + (i + 1) * 10);
        } catch (error) {
          console.error(`Error generating image ${i + 1}:`, error);
          imagePrompts.push({
            page: i + 1,
            prompt: `Ilustracja dla strony ${i + 1}`,
            url: "",
          });
        }
      }

      // Add placeholders for remaining pages (can be generated on-demand in editor)
      for (let i = 3; i < 17; i++) {
        const startIdx = i * sentencesPerPage;
        const pageSentences = sentences.slice(startIdx, startIdx + Math.min(3, sentencesPerPage));
        const pageExcerpt = pageSentences.join(" ").substring(0, 200);

        imagePrompts.push({
          page: i + 1,
          prompt: `Strona ${i + 1} opowieści: ${pageExcerpt}`,
          url: "", // Empty - will be generated on demand
          referenceImageBase64: mainCharacterPhoto,
          style: style,
        });
      }

      sessionStorage.setItem("imagePrompts", JSON.stringify(imagePrompts));

      setProgress(100);
      setGenerationStatus("complete");

      // Redirect to edit page after 2 seconds
      setTimeout(() => {
        router.push("/new/edit");
      }, 2000);

    } catch (error) {
      console.error("Generation error:", error);
      setGenerationStatus("error");
      setErrorMessage(error instanceof Error ? error.message : "Wystąpił nieoczekiwany błąd");
    }
  };

  const getStatusMessage = () => {
    switch (generationStatus) {
      case "loading":
        return "Przygotowywanie...";
      case "generating-story":
        return "🖋️ AI pisze Twoją opowieść...";
      case "generating-images":
        return "🎨 Tworzę ilustracje...";
      case "complete":
        return "✅ Gotowe! Przekierowuję do edytora...";
      case "error":
        return "❌ Błąd";
      default:
        return "Ładowanie...";
    }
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
        {generationStatus === "error" ? (
          <div className="text-center">
            <div className="text-6xl mb-4">❌</div>
            <h1 className="text-3xl font-kid text-indigo-900 mb-4 kid-glow">
              Coś poszło nie tak
            </h1>
            <p className="text-indigo-700/80 mb-8">{errorMessage}</p>
            <Link href="/new">
              <Button size="lg" className="kid-button rounded-full">
                Spróbuj ponownie
              </Button>
            </Link>
          </div>
        ) : generationStatus === "complete" ? (
          <div className="text-center">
            <div className="text-6xl mb-4 animate-bounce">🎉</div>
            <h1 className="text-3xl font-kid text-indigo-900 mb-4 kid-glow">
              Twoja książka jest gotowa!
            </h1>
            <p className="text-indigo-700/80 mb-8">
              Wygenerowaliśmy unikalną opowieść specjalnie dla Ciebie.
              Za chwilę przejdziesz do edytora, gdzie będziesz mógł dostosować treść i obrazki.
            </p>
            <div className="inline-block animate-spin text-4xl">⏳</div>
          </div>
        ) : (
          <div className="text-center">
            <h1 className="text-3xl font-kid text-indigo-900 mb-4 kid-glow">
              Tworzę Twoją książkę
            </h1>
            <p className="text-indigo-700/80 mb-12">
              To może potrwać 1-2 minuty. Proszę nie zamykaj tej strony.
            </p>

            {/* Progress Bar */}
            <div className="mb-8">
              <div className="w-full bg-white/80 rounded-full h-4 mb-4 overflow-hidden kid-border">
                <div
                  className="bg-linear-to-r from-pink-400 to-sky-400 h-4 transition-all duration-500 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-sm font-medium text-indigo-800/80">{progress}% - {getStatusMessage()}</p>
            </div>

            {/* Animation */}
            <div className="flex justify-center items-center space-x-4 mb-8">
              <div className="text-6xl animate-pulse">📖</div>
              <div className="text-4xl animate-bounce">✨</div>
              <div className="text-6xl animate-pulse">🎨</div>
            </div>

            {/* Info Cards */}
            <div className="kid-card p-6 text-left">
              <h3 className="font-kid text-indigo-900 mb-3">Co się dzieje teraz?</h3>
              <ul className="space-y-2 text-sm text-indigo-800/80">
                <li className={generationStatus === "generating-story" ? "font-bold text-blue-600" : ""}>
                  {generationStatus === "loading" || generationStatus === "generating-story" ? "🔄" : "✅"} AI pisze unikalną opowieść dopasowaną do wybranych bohaterów i tematu
                </li>
                <li className={generationStatus === "generating-images" ? "font-bold text-blue-600" : ""}>
                  {generationStatus === "loading" || generationStatus === "generating-story" ? "⏳" : generationStatus === "generating-images" ? "🔄" : "✅"} Tworzę ilustracje w wybranym stylu artystycznym
                </li>
                <li className="text-gray-500">
                  ⏭️ Za chwilę będziesz mógł edytować treść i zamieniać obrazki
                </li>
              </ul>
            </div>

            {generatedStory && (
              <div className="mt-8 bg-green-50 rounded-lg p-6 border border-green-200 text-left">
                <h3 className="font-semibold text-gray-900 mb-2">✅ Opowieść gotowa!</h3>
                <p className="text-sm text-gray-600">
                  {generatedStory.substring(0, 200)}...
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
