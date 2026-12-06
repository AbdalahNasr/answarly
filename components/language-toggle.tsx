"use client"

import { Button } from "@/components/ui/button"
import { useI18n } from "./i18n"

export default function LanguageToggle({ compact = false }: { compact?: boolean }) {
  const { lang, setLang, mounted } = useI18n()
  
  if (!mounted) {
    return (
      <Button
        variant="outline"
        size={compact ? "icon" : "default"}
        className={`rounded-full border-white/60 bg-white/80 transition-colors dark:border-white/10 dark:bg-white/5 ${compact ? "size-9 shrink-0 p-0 text-xs" : "px-4 py-2 text-sm"}`}
        aria-label="Toggle language"
      >
        {compact ? (
          <span className="font-semibold">EN</span>
        ) : (
          <>
            <span className="font-semibold">EN</span>
            <span className="mx-2 opacity-50">/</span>
            <span className="opacity-70">AR</span>
          </>
        )}
      </Button>
    )
  }
  
  return (
    <Button
      variant="outline"
      size={compact ? "icon" : "default"}
      className={`rounded-full border-white/60 bg-white/80 transition-colors dark:border-white/10 dark:bg-white/5 ${compact ? "size-9 shrink-0 p-0 text-xs" : "px-4 py-2 text-sm"}`}
      onClick={() => setLang(lang === "en" ? "ar" : "en")}
      aria-label="Toggle language"
    >
      {compact ? (
        <span className="font-semibold">{lang.toUpperCase()}</span>
      ) : (
        <>
          <span className={lang === "en" ? "font-semibold" : "opacity-70"}>EN</span>
          <span className="mx-2 opacity-50">/</span>
          <span className={lang === "ar" ? "font-semibold" : "opacity-70"}>AR</span>
        </>
      )}
    </Button>
  )
}
