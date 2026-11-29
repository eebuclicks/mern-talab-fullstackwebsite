import type { CSSProperties } from 'react'

type Word = {
  text: string
  lang: string
  /** Position as % of the viewport; kept clear of the centre column */
  top: number
  left: number
  size: number
  rotate?: number
  rtl?: boolean
  /** Only shown from md up, so phones keep a clean margin */
  wide?: boolean
}

// "Chai" around the world (32 languages), set faintly in the page margins
const WORDS: Word[] = [
  { text: 'चाय', lang: 'hi', top: 8, left: 6, size: 54, rotate: -6 },
  { text: 'چائے', lang: 'ur', top: 14, left: 78, size: 50, rotate: 4, rtl: true },
  { text: 'Tea', lang: 'en', top: 30, left: 12, size: 34, rotate: 3, wide: true },
  { text: 'চা', lang: 'bn', top: 4, left: 58, size: 30, wide: true },
  { text: '茶', lang: 'zh', top: 36, left: 86, size: 58, rotate: -4 },
  { text: 'சாய்', lang: 'ta', top: 52, left: 4, size: 30, rotate: -3, wide: true },
  { text: 'Çay', lang: 'tr', top: 58, left: 80, size: 30, rotate: 5, wide: true },
  { text: 'ਚਾਹ', lang: 'pa', top: 70, left: 14, size: 40, rotate: 4 },
  { text: 'Чай', lang: 'ru', top: 74, left: 72, size: 36, rotate: -5, wide: true },
  { text: 'شاي', lang: 'ar', top: 88, left: 6, size: 34, rotate: -2, rtl: true, wide: true },
  { text: 'ચા', lang: 'gu', top: 86, left: 86, size: 44, rotate: 3 },
  { text: 'ചായ', lang: 'ml', top: 22, left: 28, size: 24, rotate: -8, wide: true },
  { text: 'Thé', lang: 'fr', top: 44, left: 66, size: 22, rotate: 6, wide: true },
  { text: '차', lang: 'ko', top: 92, left: 40, size: 28, wide: true },
  { text: 'ಚಹಾ', lang: 'kn', top: 64, left: 30, size: 22, rotate: 7, wide: true },
  { text: 'Chá', lang: 'pt', top: 6, left: 34, size: 22, rotate: 2, wide: true },
  { text: 'お茶', lang: 'ja', top: 24, left: 90, size: 30, rotate: -3, wide: true },
  { text: 'ชา', lang: 'th', top: 46, left: 20, size: 28, rotate: 5, wide: true },
  { text: 'چای', lang: 'fa', top: 66, left: 90, size: 34, rotate: -4, rtl: true, wide: true },
  { text: 'තේ', lang: 'si', top: 80, left: 26, size: 26, rotate: 3, wide: true },
  { text: 'चिया', lang: 'ne', top: 40, left: 4, size: 30, rotate: -5, wide: true },
  { text: 'चहा', lang: 'mr', top: 94, left: 70, size: 28, rotate: 4, wide: true },
  { text: 'ଚା', lang: 'or', top: 30, left: 72, size: 26, rotate: -6, wide: true },
  { text: 'టీ', lang: 'te', top: 12, left: 20, size: 30, rotate: 6, wide: true },
  { text: 'Τσάι', lang: 'el', top: 50, left: 74, size: 24, rotate: -2, wide: true },
  { text: 'Trà', lang: 'vi', top: 2, left: 82, size: 26, rotate: 3, wide: true },
  { text: 'תה', lang: 'he', top: 16, left: 64, size: 26, rotate: -4, rtl: true, wide: true },
  { text: 'Chai', lang: 'sw', top: 94, left: 22, size: 24, rotate: -3, wide: true },
  { text: 'Thee', lang: 'nl', top: 2, left: 46, size: 22, rotate: 2, wide: true },
  { text: 'Tè', lang: 'it', top: 42, left: 76, size: 22, rotate: 5, wide: true },
  { text: 'Herbata', lang: 'pl', top: 60, left: 2, size: 20, rotate: -6, wide: true },
  { text: 'চাহ', lang: 'as', top: 78, left: 92, size: 26, rotate: -3, wide: true },
]

export function ChaiWords() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden select-none">
      {WORDS.map((w) => (
        <span
          key={`${w.lang}-${w.text}`}
          lang={w.lang}
          dir={w.rtl ? 'rtl' : undefined}
          className={`absolute leading-none whitespace-nowrap text-decoction/[0.07] ${w.wide ? 'hidden md:block' : ''} ${w.lang === 'ur' ? 'font-nastaliq' : ''}`}
          style={
            {
              top: `${w.top}%`,
              left: `${w.left}%`,
              fontSize: `${w.size}px`,
              transform: w.rotate ? `rotate(${w.rotate}deg)` : undefined,
            } satisfies CSSProperties
          }
        >
          {w.text}
        </span>
      ))}
    </div>
  )
}
