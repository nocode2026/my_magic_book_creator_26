import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="min-h-screen kid-bg">
      {/* Header */}
      <header className="kid-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">✨</span>
            <h1 className="text-xl font-kid text-indigo-900">Magiczna Książka</h1>
          </div>
          <nav className="flex items-center gap-4">
            <Link href="/login" className="text-gray-600 hover:text-gray-900">
              Logowanie
            </Link>
            <Link href="/new">
              <Button className="kid-button rounded-full">Stwórz Książkę</Button>
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-5xl font-kid text-indigo-900 mb-6 kid-glow">
            Stwórz spersonalizowaną książkę dla dzieci
          </h2>
          <p className="text-xl text-indigo-700/80 mb-8">
            Dzięki zaawansowanej technologii AI stworzysz całkowicie unikalną opowieść, 
            w której Twoje dziecko gra główną rolę. Prześlij zdjęcie i zobacz, jak magia ożywa!
          </p>
          <Link href="/new">
            <Button size="lg" className="text-lg px-8 kid-button rounded-full">
              Zacznij Tworzyć →
            </Button>
          </Link>
          <p className="text-indigo-700/70 mt-4">✨ 119,083 magicznych książek, które ożyły</p>
        </div>
      </section>

      {/* How it Works */}
      <section className="bg-white py-20 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-16">
            Jak to działa?
          </h3>
          <div className="grid md:grid-cols-3 gap-12">
            {/* Step 1 */}
            <div className="text-center">
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">1️⃣</span>
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-2">
                Spersonalizuj głównego bohatera
              </h4>
              <p className="text-gray-600">
                Uzupełnij imiona i dane postaci, a następnie prześlij ich zdjęcia do naszej AI.
              </p>
            </div>

            {/* Step 2 */}
            <div className="text-center">
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">2️⃣</span>
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-2">
                Stwórz spersonalizowaną opowieść
              </h4>
              <p className="text-gray-600">
                Wybierz temat, styl i opcje stylu. Nasza AI stworzy unikalną opowieść na miarę.
              </p>
            </div>

            {/* Step 3 */}
            <div className="text-center">
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">3️⃣</span>
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-2">
                Otrzymaj książkę
              </h4>
              <p className="text-gray-600">
                eBook za 29,99 zł lub twarda oprawa za 119,90 zł - otrzymaj natychmiast!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Dlaczego wybrać Magiczną Książkę?
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="flex gap-4">
              <div className="text-2xl">✓</div>
              <div>
                <h4 className="font-semibold text-gray-900">Całkowicie unikalne opowieści</h4>
                <p className="text-gray-600">Każda opowieść jest generowana od nowa na podstawie danych Twojego dziecka</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="text-2xl">✓</div>
              <div>
                <h4 className="font-semibold text-gray-900">Gotowa w 2 godziny</h4>
                <p className="text-gray-600">Nie czekaj miesiące - otrzymaj eBooka natychmiast</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="text-2xl">✓</div>
              <div>
                <h4 className="font-semibold text-gray-900">Wysokiej jakości ilustracje</h4>
                <p className="text-gray-600">AI generuje piękne, kolorowe ilustracje dopasowane do opowieści</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="text-2xl">✓</div>
              <div>
                <h4 className="font-semibold text-gray-900">Modyfikuj w każdym momencie</h4>
                <p className="text-gray-600">Zmień tekst, ilustracje lub styl zanim zamawiasz druk</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="text-2xl">✓</div>
              <div>
                <h4 className="font-semibold text-gray-900">25 języków</h4>
                <p className="text-gray-600">Stwórz książkę w języku swojego dziecka</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="text-2xl">✓</div>
              <div>
                <h4 className="font-semibold text-gray-900">Wysyłka na cały świat</h4>
                <p className="text-gray-600">Dostawa fizycznych książek do 26 krajów</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 text-white py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-4xl font-bold mb-6">
            Gotowy na magię?
          </h3>
          <p className="text-xl mb-8 text-blue-100">
            Stwórz wyjątkową książkę dla swojego dziecka już dzisiaj!
          </p>
          <Link href="/new">
            <Button size="lg" variant="outline" className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8">
              Zacznij teraz →
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <p>&copy; 2026 Magiczna Książka dla Dzieci. Wszystkie prawa zastrzeżone.</p>
            <div className="flex gap-4">
              <Link href="/terms" className="hover:text-white">
                Regulamin
              </Link>
              <Link href="/privacy" className="hover:text-white">
                Prywatność
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

