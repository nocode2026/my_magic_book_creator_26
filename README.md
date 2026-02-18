# 📚 Magiczna Książka dla Dzieci - AI Children's Book Creator

Aplikacja do tworzenia spersonalizowanych książek dla dzieci za pomocą AI. Prześlij zdjęcia, wybierz temat - a nasza AI stworzy unikalną opowieść z przepięknymi ilustracjami.

## 🎯 Funkcjonalności (MVP)

- ✅ Wybór grupy wiekowej (0-2, 3-5, 6-9, 10+ lat)
- ✅ Dodawanie postaci z zdjęciami (do 5 postaci)
- ✅ Wybór tematu, przedmiotu i stylu ilustracji
- ✅ Podgląd generowanej książki
- ✅ Wybór formatu (eBook za 29,99 zł, Twarda oprawa za 119,90 zł)
- ✅ Checkout z danymi dostawy
- 🔜 Integracja OpenAI do generacji opowieści AI
- 🔜 Integracja Stripe do płatności
- 🔜 System konta użytkownika
- 🔜 Zarządzanie zamówionymi książkami

## 🚀 Stack Techniczny

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS v4
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL + Prisma ORM
- **AI**: OpenAI API (GPT-4 do generacji opowieści)
- **Payments**: Stripe
- **Authentication**: NextAuth.js (planned)

## 📋 Architektura

```
src/
├── app/
│   ├── page.tsx              # Homepage
│   ├── layout.tsx
│   ├── new/
│   │   ├── page.tsx          # Wybór kategorii wiekowej
│   │   ├── characters/       # Dodawanie postaci
│   │   ├── story/            # Wybór tematu
│   │   ├── preview/          # Podgląd i wybór formatu
│   │   └── checkout/         # Finalizacja zamówienia
│   └── api/                  # API Routes (planned)
├── components/
│   └── ui/                   # Reusable UI components
└── lib/
    └── utils.ts              # Utility functions

prisma/
└── schema.prisma             # Database schema
```

## 🔧 Setup i Uruchomienie

### Wymagania
- Node.js 18+
- PostgreSQL 14+
- npm

### Instalacja

```bash
# 1. Zainstaluj dependencies
npm install

# 2. Skonfiguruj zmienne środowiskowe (.env.local)
# DATABASE_URL - PostgreSQL connection string
# OPENAI_API_KEY - API key do OpenAI
# STRIPE_*_KEY - Stripe keys

# 3. Setup bazy danych
npx prisma migrate dev

# 4. Uruchom dev server
npm run dev
```

Otwórz http://localhost:3000 w przeglądarce.

## 🛠️ Dev Commands

```bash
npm run dev          # Uruchom dev server
npm run build        # Build production
npm run lint         # Run ESLint
```

## 📄 License

MIT

