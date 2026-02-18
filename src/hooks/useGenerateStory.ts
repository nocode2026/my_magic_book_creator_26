import { useState } from "react";

export interface UseGenerateStoryProps {
  characterNames: string[];
  ageGroup: string;
  theme: string;
  subject: string;
  style: string;
}

export function useGenerateStory() {
  const [loading, setLoading] = useState(false);
  const [story, setStory] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const generate = async (params: UseGenerateStoryProps) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/books/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(params),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to generate story");
      }

      const data = await response.json();
      setStory(data.story);
      return data.story;
    } catch (err: any) {
      const errorMessage = err.message || "Unknown error occurred";
      setError(errorMessage);
      console.error("Error generating story:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { generate, story, loading, error };
}
