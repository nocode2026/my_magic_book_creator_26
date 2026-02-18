"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function CharactersRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/new/upload");
  }, [router]);

  return null;
}
