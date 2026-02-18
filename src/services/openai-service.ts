import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export interface StoryParams {
  characterNames: string[];
  ageGroup: string;
  theme: string;
  subject: string;
  style: string;
}

/**
 * Generate personalized children's story using OpenAI
 */
export async function generateStory(params: StoryParams): Promise<string> {
  const { characterNames, ageGroup, theme, subject, style } = params;

  const prompt = `
Jesteś profesjonalnym pisarzem książek dla dzieci. Napisz spersonalizowaną opowieść dla dziecka z następującymi parametrami:

**Bohaterowie**: ${characterNames.join(", ")}
**Wiek dziecka**: ${ageGroup} lat
**Temat**: ${theme}
**Przedmiot**: ${subject}
**Styl ilustracji**: ${style}

WYMAGANIA:
- Długość: 1400-1700 słów (17 stron książki)
- Język: LITERACKI JĘZYK POLSKI (nie potoczny, nie uproszczony)
- Pełne, poprawne zdania kończące się kropką, wykrzyknikiem lub znakiem zapytania
- Dostosowana do wieku dziecka, ale z bogatym słownictwem
- Wszyscy bohaterowie są głównymi postaciami
- Przesłanie moralne lub edukacyjne
- Żywy, opisowy język z poetyckymi porównaniami
- Emocjonalne, angażujące
- Elementy magii i fantazji
- Onomatopeje gdzie odpowiednie (brzęk, chlup, fiuu)
- Struktura: wyraźny początek, rozwinięcie, zakończenie

WAŻNE: 
- Pisz pełnymi zdaniami - każde zdanie musi kończyć się kropką, wykrzyknikiem lub pytajnikiem
- Używaj literackiego polskiego (np. "ujrzał" zamiast "zobaczył", "rzekła" zamiast "powiedziała")
- Unikaj prostych konstrukcji - stosuj metafory i porównania
- Dbaj o rytm i melodyjność tekstu

Napisz teraz tę magiczną opowieść w literackim języku polskim!`;

  try {
    const message = await openai.chat.completions.create({
      model: "gpt-4-turbo",
      max_tokens: 2500,
      temperature: 0.8,
      messages: [
        {
          role: "system",
          content: "Jesteś nagradzanym pisarzem literatury dziecięcej w Polsce. Piszesz w pięknym, literackim języku polskim, używając bogatego słownictwa i poetyckich opisów. Każde Twoje zdanie jest pełne i kończy się odpowiednim znakiem interpunkcyjnym.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    const textContent = message.choices[0]?.message?.content;
    if (!textContent) {
      throw new Error("No text content in response");
    }

    return textContent;
  } catch (error) {
    console.error("Error generating story:", error);
    throw error;
  }
}

/**
 * Analyze character image using GPT-4 Vision
 * Returns detailed description for consistent character generation
 */
export async function analyzeCharacterImage(imageBase64: string): Promise<string> {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      max_tokens: 500,
      messages: [
        {
          role: "user",
          content: [
            {
              type: "text",
              text: `Przeanalizuj to zdjęcie dziecka i opisz szczegółowo wygląd postaci w sposób, który pozwoli na spójne generowanie ilustracji w książce dla dzieci.

OPISZ DOKŁADNIE:
- Wiek (przybliżony)
- Płeć
- Kolor i długość włosów, fryzura
- Kolor oczu
- Karnacja skóry
- Charakterystyczne cechy (uśmiech, piegi, okulary, itp.)
- Ubiór widoczny na zdjęciu (jeśli istotny)

Odpowiedz TYLKO opisem, bez komentarzy. Format: "Dziecko to... ma... nosi..."`,
            },
            {
              type: "image_url",
              image_url: {
                url: `data:image/jpeg;base64,${imageBase64}`,
              },
            },
          ],
        },
      ],
    });

    const description = response.choices[0]?.message?.content;
    if (!description) {
      throw new Error("No description in response");
    }

    return description.trim();
  } catch (error) {
    console.error("Error analyzing character image:", error);
    throw error;
  }
}

/**
 * Generate illustration using DALL-E 3
 */
export async function generateImage(
  prompt: string,
  characterDescription: string,
  style: string
): Promise<string> {
  try {
    // Combine character description with scene prompt
    const fullPrompt = `${style} styl ilustracji dla książki dziecięcej. 

POSTAĆ: ${characterDescription}

SCENA: ${prompt}

Wymagania:
- Ilustracja kawaii/bajkowa/dziecięca
- Jasne, żywe kolory
- Przyjazna atmosfera
- Postać zgodna z opisem
- Wysokiej jakości, szczegółowa
- Tło pasujące do sceny`;

    const response = await openai.images.generate({
      model: "dall-e-3",
      prompt: fullPrompt,
      n: 1,
      size: "1024x1024",
      quality: "standard",
      style: "vivid",
    });

    if (!response.data || !response.data[0]?.url) {
      throw new Error("No image URL in response");
    }

    return response.data[0].url;
  } catch (error) {
    console.error("Error generating image:", error);
    throw error;
  }
}

/**
 * Generate illustration prompt for AI image generation
 */
export async function generateIllustrationPrompt(
  storyExcerpt: string,
  characterName: string,
  style: string
): Promise<string> {
  const prompt = `
Based on this story excerpt about "${characterName}", generate a detailed visual prompt for DALL-E image generation.

Story: ${storyExcerpt}

Requirements:
- Style: ${style}
- Age-appropriate
- Detailed and vivid
- Include composition and mood
- Be specific about colors and elements

Generate only the image prompt, nothing else.`;

  try {
    const message = await openai.chat.completions.create({
      model: "gpt-4-turbo",
      max_tokens: 200,
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    const textContent = message.choices[0]?.message?.content;
    if (!textContent) {
      throw new Error("No text content in response");
    }

    return textContent;
  } catch (error) {
    console.error("Error generating illustration prompt:", error);
    throw error;
  }
}
