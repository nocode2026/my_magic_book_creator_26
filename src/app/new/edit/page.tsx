"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";

interface BookPage {
  type: "cover" | "dedication" | "story" | "author";
  pageNumber: number;
  content: string;
  imageUrl?: string;
  imagePrompt?: string;
}

export default function EditPage() {
  const router = useRouter();
  const [bookPages, setBookPages] = useState<BookPage[]>([]);
  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  
  // Book metadata
  const [bookTitle, setBookTitle] = useState("");
  const [characters, setCharacters] = useState<string[]>([]);
  const [dedication, setDedication] = useState("Ta książka jest dedykowana dla...");

  useEffect(() => {
    // Load book parameters
    const storedCharacters = sessionStorage.getItem("bookCharacters");
    const ageGroup = sessionStorage.getItem("ageGroup");
    const style = sessionStorage.getItem("style");
    
    if (storedCharacters) {
      const parsedChars = JSON.parse(storedCharacters);
      const charNames = parsedChars.map((c: { name: string }) => c.name);
      setCharacters(charNames);
      setBookTitle(`${charNames[0]}'s Magical Adventure`);
    }

    // Load generated story and images
    const generatedStory = sessionStorage.getItem("generatedStory");
    const imagePromptsStr = sessionStorage.getItem("imagePrompts");
    const imagePrompts = imagePromptsStr ? JSON.parse(imagePromptsStr) : [];
    
    if (!generatedStory) {
      router.push("/new/generate");
      return;
    }

    // Build complete book structure (20 stron total)
    const pages: BookPage[] = [];

    // Page 0: OKŁADKA PRZEDNIA
    pages.push({
      type: "cover",
      pageNumber: 0,
      content: bookTitle || "Magiczna Przygoda",
      imageUrl: "",
    });

    // Page 1: DEDYKACJA + INFO AUTORSKIE (połączone)
    pages.push({
      type: "dedication",
      pageNumber: 1,
      content: `Ta książka jest dedykowana dla ${characters[0] || "Ciebie"}\n\nZ miłością\n\nStworzone specjalnie\nData: ${new Date().toLocaleDateString("pl-PL")}`,
      imageUrl: "",
    });

    // Pages 2-18: OPOWIEŚĆ (17 stron)
    // Dzielenie po pełnych zdaniach, nie w połowie słowa
    const sentences = generatedStory.match(/[^.!?]+[.!?]+/g) || [];
    const sentencesPerPage = Math.ceil(sentences.length / 17);
    
    for (let i = 0; i < 17; i++) {
      const startIdx = i * sentencesPerPage;
      const pageSentences = sentences.slice(startIdx, startIdx + sentencesPerPage);
      const pageText = pageSentences.join(" ").trim();

      // Find matching image from generated prompts
      const imageData = imagePrompts.find((img: any) => img.page === i + 1);

      pages.push({
        type: "story",
        pageNumber: i + 2,
        content: pageText || "",
        imageUrl: imageData?.url || "",
        imagePrompt: imageData?.prompt || `Ilustracja dla strony ${i + 1} opowieści w stylu ${style}`,
      });
    }

    // Page 19: OKŁADKA TYLNA
    pages.push({
      type: "author",
      pageNumber: 19,
      content: `Koniec magicznej przygody\n\n${bookTitle}\n\nDziękujemy za przeczytanie!`,
      imageUrl: "",
    });

    setBookPages(pages);
    setIsLoading(false);
  }, [router]);

  const handleContentChange = (pageIndex: number, newContent: string) => {
    const updatedPages = [...bookPages];
    updatedPages[pageIndex].content = newContent;
    setBookPages(updatedPages);
  };

  const handleRegenerateImage = async (pageIndex: number) => {
    alert(`Regenerowanie obrazka dla strony ${pageIndex + 1} - wkrótce dostępne!`);
  };

  const handleUploadImage = async (pageIndex: number) => {
    alert(`Upload własnego obrazka dla strony ${pageIndex + 1} - wkrótce dostępne!`);
  };

  const handleSaveAndContinue = () => {
    setIsSaving(true);

    // Save edited content
    const finalStory = bookPages
      .filter(p => p.type === "story")
      .map(p => p.content)
      .join("\n\n");

    sessionStorage.setItem("editedStory", finalStory);
    sessionStorage.setItem("bookPages", JSON.stringify(bookPages));

    setTimeout(() => {
      router.push("/new/success");
    }, 1000);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen kid-bg flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4 animate-spin">⏳</div>
          <p className="text-indigo-700/80">Ładuję edytor książki...</p>
        </div>
      </div>
    );
  }

  const currentPage = bookPages[currentPageIndex];
  if (!currentPage) return null;

  // Render different preview based on page type
  const renderPagePreview = () => {
    switch (currentPage.type) {
      case "cover":
        return (
          <div className="w-full aspect-3/4 bg-linear-to-br from-purple-400 via-pink-500 to-orange-400 rounded-xl shadow-2xl flex flex-col items-center justify-center p-8 text-white relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-4 left-4 text-6xl opacity-30">✨</div>
            <div className="absolute bottom-4 right-4 text-6xl opacity-30">🌟</div>
            <div className="absolute top-1/2 right-8 text-5xl opacity-20">⭐</div>
            
            <div className="text-8xl mb-6 animate-bounce">📖</div>
            <h1 className="text-4xl font-bold text-center mb-4 font-serif drop-shadow-lg">
              {currentPage.content}
            </h1>
            <div className="text-xl opacity-90 text-center">
              {characters.join(" • ")}
            </div>
            <div className="mt-8 text-sm opacity-75">Magiczna Książka dla Dzieci</div>
          </div>
        );

      case "dedication":
        return (
          <div className="w-full aspect-3/4 bg-linear-to-br from-pink-100 via-purple-50 to-blue-100 rounded-xl shadow-xl flex items-center justify-center p-12 relative overflow-hidden">
            {/* Decorative hearts */}
            <div className="absolute top-8 left-8 text-5xl opacity-20">💝</div>
            <div className="absolute bottom-8 right-8 text-5xl opacity-20">💖</div>
            <div className="absolute top-1/3 right-12 text-4xl opacity-15">💕</div>
            
            <div className="text-center">
              <div className="text-6xl mb-6">💌</div>
              <div className="text-gray-800 whitespace-pre-line font-serif text-lg leading-relaxed">
                {currentPage.content}
              </div>
            </div>
          </div>
        );

      case "story":
        const storyPageNumber = currentPage.pageNumber - 1; // Relative page number within story
        return (
          <div className="w-full aspect-3/4 bg-linear-to-br from-amber-50 via-yellow-50 to-orange-50 rounded-xl shadow-xl p-10 relative overflow-hidden border-4 border-amber-200">
            {/* Page number decoration */}
            <div className="absolute top-4 right-6 text-2xl font-bold text-amber-600">
              {storyPageNumber}
            </div>
            
            {/* decorative corner elements */}
            <div className="absolute top-3 left-3 w-8 h-8 border-t-4 border-l-4 border-purple-300 rounded-tl-lg"></div>
            <div className="absolute bottom-3 right-3 w-8 h-8 border-b-4 border-r-4 border-purple-300 rounded-br-lg"></div>
            
            {/* Content */}
            <div className="h-full flex flex-col">
              {/* Image placeholder */}
              <div className="mb-6 w-full h-48 bg-linear-to-br from-purple-200 to-blue-200 rounded-lg flex items-center justify-center border-2 border-purple-300">
                {currentPage.imageUrl ? (
                  <img src={currentPage.imageUrl} alt={`Page ${storyPageNumber}`} className="w-full h-full object-cover rounded-lg" />
                ) : (
                  <div className="text-center">
                    <div className="text-5xl mb-2">🎨</div>
                    <p className="text-sm text-gray-600">Ilustracja</p>
                  </div>
                )}
              </div>
              
              {/* Text content */}
              <div className="flex-1 overflow-hidden">
                <p className="text-gray-800 font-serif text-base leading-relaxed line-clamp-10">
                  {currentPage.content}
                </p>
              </div>
            </div>
          </div>
        );

      case "author":
        return (
          <div className="w-full aspect-3/4 bg-linear-to-br from-purple-400 via-pink-500 to-orange-400 rounded-xl shadow-2xl flex items-center justify-center p-12 relative overflow-hidden text-white">
            {/* Decorative elements - tylna okładka */}
            <div className="absolute top-6 right-6 text-6xl opacity-30">🌟</div>
            <div className="absolute bottom-6 left-6 text-6xl opacity-30">✨</div>
            <div className="absolute top-1/3 left-8 text-5xl opacity-20">⭐</div>
            
            <div className="text-center">
              <div className="text-7xl mb-8">📚</div>
              <div className="whitespace-pre-line font-serif text-2xl font-bold leading-relaxed drop-shadow-lg">
                {currentPage.content}
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen kid-bg">
      {/* Header */}
      <header className="kid-header sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-xl font-kid text-indigo-900 flex items-center gap-2">
              <span>✨</span> Magiczna Książka
            </Link>
            <div className="text-sm text-indigo-700/80 bg-white/80 px-4 py-2 rounded-full border border-blue-200/60">
              Strona {currentPageIndex + 1} / {bookPages.length}
              <span className="ml-2 text-gray-500">
                ({currentPage.type === "cover" ? "Okładka przednia" : 
                  currentPage.type === "dedication" ? "Dedykacja" : 
                  currentPage.type === "author" ? "Okładka tylna" : 
                  `Opowieść ${currentPage.pageNumber - 1}`})
              </span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Title */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            📝 Edytor książki
          </h1>
          <p className="text-gray-600">
            Dostosuj treść i obrazki według własnych preferencji. Zobacz bajkowy design stron!
          </p>
        </div>

        {/* Editor Layout */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Left: Text Editor */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center justify-between">
              <span>
                ✏️ {currentPage.type === "cover" ? "Tytuł okładki przedniej" :
                     currentPage.type === "dedication" ? "Dedykacja + Info" :
                     currentPage.type === "author" ? "Okładka tylna" :
                     `Treść strony ${currentPage.pageNumber - 1}`}
              </span>
            </h2>
            
            <textarea
              value={currentPage.content}
              onChange={(e) => handleContentChange(currentPageIndex, e.target.value)}
              className="w-full h-96 px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none font-serif text-base leading-relaxed"
              placeholder={
                currentPage.type === "cover" ? "Tytuł książki..." :
                currentPage.type === "dedication" ? "Tekst dedykacji..." :
                "Tekst strony..."
              }
            />
            <p className="text-xs text-gray-500 mt-2">
              {currentPage.type === "cover" && "Tytuł pojawi się na okładce przedniej z efektami gradientu i dekoracjami"}
              {currentPage.type === "dedication" && "Dedykacja + informacje autorskie na drugiej stronie książki"}
              {currentPage.type === "story" && "Tekst podzielony po pełnych zdaniach, sformatowany z bajkowym tłem i ilustracją"}
              {currentPage.type === "author" && "Okładka tylna - zakończenie książki"}
            </p>
          </div>

          {/* Right: Page Preview */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              👁️ Podgląd strony (bajkowy design!)
            </h2>
            
            <div className="flex justify-center">
              {renderPagePreview()}
            </div>

            {/* Image Actions (only for story pages) */}
            {currentPage.type === "story" && (
              <div className="mt-6 space-y-3">
                <Button
                  onClick={() => handleRegenerateImage(currentPageIndex)}
                  variant="outline"
                  className="w-full"
                >
                  🔄 Wygeneruj nowy obrazek (DALL-E)
                </Button>
                <Button
                  onClick={() => handleUploadImage(currentPageIndex)}
                  variant="outline"
                  className="w-full"
                >
                  📤 Wgraj własny obrazek
                </Button>
                {currentPage.imagePrompt && (
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <p className="text-xs text-gray-600 font-medium mb-1">Prompt dla AI:</p>
                    <p className="text-xs text-gray-500">{currentPage.imagePrompt}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Page Navigation */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <Button
              onClick={() => setCurrentPageIndex(Math.max(0, currentPageIndex - 1))}
              disabled={currentPageIndex === 0}
              variant="outline"
            >
              ← Poprzednia strona
            </Button>

            <div className="text-sm font-medium text-gray-700">
              {currentPageIndex + 1} / {bookPages.length}
            </div>

            <Button
              onClick={() => setCurrentPageIndex(Math.min(bookPages.length - 1, currentPageIndex + 1))}
              disabled={currentPageIndex === bookPages.length - 1}
              variant="outline"
            >
              Następna strona →
            </Button>
          </div>

          {/* Page Thumbnails with labels */}
          <div className="grid grid-cols-10 gap-2">
            {bookPages.map((page, index) => (
              <button
                key={index}
                onClick={() => setCurrentPageIndex(index)}
                className={`aspect-square rounded-md border-2 transition-all text-xs font-medium flex flex-col items-center justify-center p-1 ${
                  currentPageIndex === index
                    ? "border-blue-600 bg-blue-50 text-blue-600"
                    : "border-gray-200 bg-white text-gray-400 hover:border-gray-300"
                }`}
              >
                <div className="text-lg mb-1">
                  {page.type === "cover" ? "📖" :
                   page.type === "dedication" ? "💌" :
                   page.type === "author" ? "📚" : "📄"}
                </div>
                <div className="text-[10px]">{index + 1}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Final Actions */}
        <div className="bg-linear-to-br from-green-50 to-blue-50 rounded-lg shadow-lg p-8 text-center border-2 border-green-200">
          <h2 className="text-2xl font-bold text-gray-900 mb-3">
            ✅ Gotowe do finalizacji?
          </h2>
          <p className="text-gray-600 mb-6">
            Po zatwierdzeniu wygenerujemy Twój PDF z okładką przednią, dedykacją, 17 stronami opowieści i okładką tylną (20 stron).
            Otrzymasz link na email i będziesz mógł pobrać gotową książkę!
          </p>
          
          <div className="flex gap-4 justify-center">
            <Link href="/new/preview">
              <Button variant="outline" size="lg">
                ← Wróć do podglądu
              </Button>
            </Link>
            
            <Button
              onClick={handleSaveAndContinue}
              disabled={isSaving}
              size="lg"
              className="bg-green-600 hover:bg-green-700"
            >
              {isSaving ? (
                <>
                  <span className="animate-spin mr-2">⏳</span>
                  Zapisuję...
                </>
              ) : (
                <>
                  📄 Zatwierdź i wygeneruj PDF
                </>
              )}
            </Button>
          </div>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-sm text-gray-700">
              <strong>Struktura PDF:</strong> Okładka przednia → Dedykacja → 17 stron opowieści → Okładka tylna = <strong>{bookPages.length} stron (20 total)</strong>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
