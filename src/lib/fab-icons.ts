// src/lib/fab-icons.ts
export const FAB_ICONS = {
  Home: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z"/></svg>`,
  Globe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 0 0 18"/><path d="M12 3a14 14 0 0 1 0 18"/></svg>`,
  Heart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-4.6-9.5-9.2C.8 8.6 2.8 4.5 6.8 4.5c2.2 0 3.9 1.2 5.2 2.8 1.3-1.6 3-2.8 5.2-2.8 4 0 6 4.1 4.3 7.3C19 16.4 12 21 12 21z"/></svg>`,
  ArrowUp: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5"/><path d="m5 12 7-7 7 7"/></svg>`,
  Close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
  Search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.35-4.35"/></svg>`,
  Gift: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="13" rx="2"/><path d="M12 8v13"/><path d="M3 12h18"/><path d="M12 8c-1.5-2.5-5-3-5.5-.5S9.5 8 12 8Zm0 0c1.5-2.5 5-3 5.5-.5S14.5 8 12 8Z"/></svg>`,
  Zen: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
    <!-- Vòng tròn viên mãn (Ensō / hào quang) -->
    <path d="M12 3.5a8.5 8.5 0 1 1-6.01 2.49" />
    <!-- Đầu & vai dáng thiền giả -->
    <circle cx="12" cy="9.2" r="1.7" />
    <path d="M9.2 14.5c.8-1.4 1.8-2 2.8-2s2 .6 2.8 2" />
    <!-- Đế tòa sen / thế kiết già -->
    <path d="M6.8 17.5c1.6.9 3.3 1.3 5.2 1.3s3.6-.4 5.2-1.3" />
    <path d="M8.5 16.3c1.1.7 2.2 1 3.5 1s2.4-.3 3.5-1" />
  </svg>`,
} as const;

export type FabIconName = keyof typeof FAB_ICONS;
