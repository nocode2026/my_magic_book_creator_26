# Flow Aplikacji - Magiczna Książka dla Dzieci

## 🔒 Bezpieczeństwo: Płatność PRZED Uploadem Zdjęć

---

## NOWY FLOW (Bezpieczny)

```
1. Homepage (/)
2. Age Selection (/new?age=...)
3. Story Parameters (/new/story) - BEZ postaci!
4. Preview & Summary (/new/preview)
5. 💳 CHECKOUT & PAYMENT (/new/checkout) ← BARIERA WIEKU
6. ✅ Upload Photos (/new/upload) ← Tylko po płatności
7. Generate Book (/new/generate)
8. Edit Book (/new/edit)
9. Success & Download (/new/success)
```

---

## SZCZEGÓŁOWY OPIS KROKÓW

### 1. **Homepage (/)** 
**Cel:** Wprowadzenie do usługi
**Zawartość:**
- Hero section z przykładami książek
- Call to action: "Stwórz książkę"
- Cennik: 29,99 zł (eBook), 119,90 zł (hardcover)
- Przykładowe ilustracje (bez zdjęć dzieci)

**Bezpieczeństwo:**
- ✅ Brak wrażliwych danych
- ✅ Publiczna strona

---

### 2. **Age Selection (/new?age=X)**
**Cel:** Wybór grupy wiekowej dziecka
**Zawartość:**
- 4 opcje: 0-2, 3-5, 6-9, 10+ lat
- Krótki opis każdej grupy

**Dlaczego na początku:**
- ✅ Personalizacja treści książki
- ✅ Brak wrażliwych danych - tylko liczba
- ✅ Nie wymaga logowania

**Bezpieczeństwo:**
- ✅ Zero danych osobowych
- ✅ Tylko wybór z listy

---

### 3. **Story Parameters (/new/story)**
**Cel:** Wybór tematu, przedmiotu i stylu ilustracji
**Zawartość:**
- Temat (przygoda, edukacyjny, fantasy, etc.)
- Przedmiot (dinozaury, kemping, piraci, etc.)
- Styl ilustracji (akwarela, 3D, geometryczny, etc.)
- **BRAK UPLOAD ZDJĘĆ** - tylko parametry

**Dlaczego tutaj:**
- ✅ Użytkownik buduje wizję książki
- ✅ Można podglądnąć przykłady bez zdjęć
- ✅ Nie wymaga płatności ani danych

**Bezpieczeństwo:**
- ✅ Zero zdjęć dzieci
- ✅ Tylko preferencje stylistyczne
- ✅ Dane przechowywane w sessionStorage (lokalnie)

---

### 4. **Preview & Summary (/new/preview)**
**Cel:** Pokazanie czego się spodziewać + zachęta do zakupu
**Zawartość:**
- Podsumowanie wyborów
- Mock przykładu książki (placeholder graphics)
- Informacja: "Po opłaceniu dodasz zdjęcia postaci"
- Cennik i przycisk "Zapłać i kontynuuj"

**Dlaczego tutaj:**
- ✅ Last moment przed płatnością
- ✅ Użytkownik wie co kupuje
- ✅ Transparentność procesu

**Bezpieczeństwo:**
- ✅ Wciąż bez wrażliwych danych
- ✅ Tylko informacyjnie

---

### 5. **💳 CHECKOUT & PAYMENT (/new/checkout)** 
## ⚠️ KLUCZOWY PUNKT WERYFIKACJI

**Cel:** Płatność jako bariera wieku (18+)
**Zawartość:**
- Formularz Stripe Checkout
- Wymóg karty kredytowej/debetowej
- Akceptacja Terms of Service
- Oświadczenie: "Jestem rodzicem/opiekunem prawnym dziecka"

**DLACZEGO TO DZIAŁA:**
1. **Weryfikacja wieku:**
   - ✅ Tylko osoby 18+ mogą mieć kartę kredytową/debetową
   - ✅ Stripe automatycznie weryfikuje dane płatnika
   
2. **Odpowiedzialność prawna:**
   - ✅ Mamy dane osobowe: imię, nazwisko, adres email
   - ✅ Transaction ID powiązany z płatnikiem
   - ✅ W razie nadużycia: możliwość blacklisty + zgłoszenie organom
   
3. **Bariera psychologiczna:**
   - ✅ Płatność 29,99 zł = commitment
   - ✅ Zniechęca osoby działające w złej wierze (brak anonimowości)

4. **Zapis prawny:**
   - ✅ Terms of Service zawiera:
     - "Potwierdzam, że jestem rodzicem/opiekunem prawnym"
     - "Zdjęcia dziecka przekazuję za zgodą"
     - "Odpowiedzialność karna za nadużycie systemu"
     - "Dane są przetwarzane zgodnie z RODO"

**Dane zbierane przez Stripe:**
- Imię i nazwisko
- Email
- Dane karty (hash)
- IP address
- Transaction ID

**Bezpieczeństwo:**
- ✅ **PEŁNA WERYFIKACJA** - znamy tożsamość płatnika
- ✅ **ŚLAD AUDYTOWY** - każda transakcja w logach
- ✅ **ODPOWIEDZIALNOŚĆ** - możliwość blacklisty
- ✅ **ZGODNOŚĆ Z PRAWEM** - RODO + Terms of Service

**Log zapisu w bazie:**
```sql
INSERT INTO payments (
  user_email,
  stripe_payment_id,
  amount,
  ip_address,
  accepted_terms_at,
  created_at
) VALUES (...)
```

---

### 6. **✅ Upload Photos (/new/upload)** 
## ⚠️ Dostęp tylko po płatności!

**Cel:** Upload zdjęć dziecka do generowania ilustracji
**Zawartość:**
- Weryfikacja payment_intent z Stripe
- Formularz upload zdjęć (1-5 postaci)
- Imiona postaci
- Preview zdjęć

**Zabezpieczenia:**
1. **Kontrola dostępu:**
   ```typescript
   // Sprawdzenie czy user zapłacił
   const paymentIntent = sessionStorage.getItem('payment_intent');
   if (!paymentIntent) {
     router.push('/new/checkout');
     return;
   }
   
   // Weryfikacja w API
   const valid = await verifyPayment(paymentIntent);
   if (!valid) {
     router.push('/new/checkout');
     return;
   }
   ```

2. **Logging każdej operacji:**
   ```sql
   INSERT INTO photo_uploads (
     payment_id,
     user_email,
     filename,
     file_hash,
     uploaded_at,
     ip_address
   ) VALUES (...)
   ```

3. **Watermark podczas edycji:**
   - Każdy wygenerowany obraz ma niewidzialny watermark z:
     - Payment ID
     - Timestamp
     - User hash

**Dlaczego PO płatności:**
- ✅ Znamy tożsamość użytkownika (Stripe data)
- ✅ Mamy commitment (zapłacił 29,99 zł)
- ✅ Możliwość blacklisty (email + card fingerprint)
- ✅ Odpowiedzialność prawna (Terms of Service)
- ✅ Logi audytowe (kto, kiedy, jakie zdjęcie)

**Bezpieczeństwo:**
- ✅ **BEZ PŁATNOŚCI = BEZ DOSTĘPU**
- ✅ **FULL AUDIT TRAIL** - każde zdjęcie logged
- ✅ **WATERMARKING** - identyfikacja źródła
- ✅ **TOŻSAMOŚĆ ZNANA** - możliwość działań prawnych

---

### 7. **Generate Book (/new/generate)**
**Cel:** Generowanie treści + ilustracji z Replicate/Flux
**Zawartość:**
- Progress bar (0-100%)
- Status: "Generating story..." → "Generating images..."
- Automatyczne przekierowanie do edytora

**Zabezpieczenia:**
1. **Weryfikacja payment:**
   ```typescript
   const paymentId = await getPaymentFromSession();
   if (!paymentId) throw new Error('Unauthorized');
   ```

2. **Logging generacji:**
   ```sql
   INSERT INTO book_generations (
     payment_id,
     story_text,
     image_count,
     generated_at,
     cost_usd
   ) VALUES (...)
   ```

3. **Rate limiting:**
   - Max 1 książka na payment_intent
   - Jeśli user próbuje ponownie: pokazuje istniejącą

**Bezpieczeństwo:**
- ✅ Weryfikacja płatności przed generowaniem
- ✅ Limit 1 książka = 1 płatność
- ✅ Pełny audit log

---

### 8. **Edit Book (/new/edit)**
**Cel:** Edycja tekstu i obrazów
**Zawartość:**
- 20 stron książki
- Edytor tekstu
- Przyciski: Regenerate Image / Upload Custom

**Zabezpieczenia:**
1. **Watermark na podglądzie:**
   - Każdy obrazek ma watermark z payment_id
   - Niewidoczny dla oka, ale w metadanych

2. **Limit edycji:**
   - Max 3 regeneracje obrazu na stronę
   - Zapobieganie wielokrotnemu abuse

**Bezpieczeństwo:**
- ✅ Watermarking obrazów
- ✅ Limit regeneracji

---

### 9. **Success & Download (/new/success)**
**Cel:** Dostarczenie finalnego produktu
**Zawartość:**
- PDF download (bez watermark)
- eBook download
- Link do zamówienia hardcover

**Finalny log:**
```sql
INSERT INTO book_downloads (
  payment_id,
  downloaded_at,
  format
) VALUES (...)
```

**Bezpieczeństwo:**
- ✅ User dostaje czysty produkt (bez watermark)
- ✅ My mamy pełny audit trail w bazie

---

## 🔐 DODATKOWE ZABEZPIECZENIA

### 1. **Terms of Service (Warunki Usługi)**
Zawiera:
- Oświadczenie: "Jestem rodzicem/opiekunem prawnym"
- Zgoda na przekazanie zdjęć dziecka
- Odpowiedzialność karna za nadużycie systemu
- Prawo do blacklisty w razie nadużycia
- Zgoda na przetwarzanie danych (RODO)

### 2. **Privacy Policy (Polityka Prywatności)**
- Jak przechowujemy zdjęcia (encrypted S3/Supabase)
- Kiedy usuwamy dane (30 dni po dostawie)
- Kto ma dostęp (tylko system AI)
- Prawo do usunięcia danych (RODO)

### 3. **Baza danych - Audit Log**
```sql
CREATE TABLE audit_log (
  id UUID PRIMARY KEY,
  payment_id VARCHAR NOT NULL,
  user_email VARCHAR NOT NULL,
  action VARCHAR NOT NULL, -- 'photo_upload', 'image_generate', 'download'
  metadata JSONB,
  ip_address VARCHAR,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_audit_payment ON audit_log(payment_id);
CREATE INDEX idx_audit_email ON audit_log(user_email);
```

### 4. **Automatyczne usuwanie**
```sql
-- Cron job - usuwanie po 30 dniach
DELETE FROM uploaded_photos 
WHERE created_at < NOW() - INTERVAL '30 days';
```

---

## 📊 PORÓWNANIE: STARY vs NOWY FLOW

| Aspekt | STARY FLOW | NOWY FLOW |
|--------|------------|-----------|
| **Upload zdjęć** | PRZED płatnością | PO płatności ✅ |
| **Weryfikacja wieku** | Brak | Karta kredytowa 18+ ✅ |
| **Tożsamość użytkownika** | Anonimowy | Znana (Stripe) ✅ |
| **Odpowiedzialność prawna** | Brak | Terms of Service ✅ |
| **Audit trail** | Brak | Pełny log ✅ |
| **Watermarking** | Brak | Tak (podczas edycji) ✅ |
| **Blacklisting** | Niemożliwy | Możliwy (email+card) ✅ |
| **RODO compliance** | Słabe | Pełne ✅ |

---

## ✅ DLACZEGO TO JEST BEZPIECZNE

1. **Bariera wieku (18+):**
   - Tylko dorośli mogą mieć kartę kredytową
   - Stripe weryfikuje tożsamość automatycznie

2. **Odpowiedzialność prawna:**
   - Znamy imię, email, IP address
   - Terms of Service z zapisem o odpowiedzialności karnej
   - Możliwość blacklisty + zgłoszenie do policji

3. **Bariera psychologiczna:**
   - Płatność 29,99 zł = commitment
   - Brak anonimowości = mniejsze ryzyko nadużycia

4. **Audit trail:**
   - Każde zdjęcie logged z payment_id
   - Każda generacja obrazu logged
   - Każdy download logged

5. **Watermarking:**
   - Niewidoczny watermark podczas edycji
   - Możliwość identyfikacji źródła w razie wycieku

6. **Auto-deletion:**
   - Zdjęcia usuwane po 30 dniach
   - Zgodność z RODO

---

## 🚀 NEXT STEPS: IMPLEMENTACJA

1. ✅ Przebudować routing stron
2. ✅ Dodać Stripe Checkout
3. ✅ Stworzyć `/new/upload` (nowa strona po checkout)
4. ✅ Dodać middleware weryfikacji płatności
5. ✅ Stworzyć tabelę `audit_log` w Supabase
6. ✅ Dodać logging do API routes
7. ✅ Stworzyć Terms of Service + Privacy Policy
8. ✅ Dodać watermarking do obrazów

---

## 💰 KOSZTY vs BEZPIECZEŃSTWO

- **Stripe fees:** 1.4% + 1 PLN = ~1.41 zł z 29.99 zł
- **Dodatkowe zabezpieczenia:** 0 zł (tylko implementacja)
- **Spokój ducha:** BEZCENNY ✅

---

Готовий zacząć implementację?
