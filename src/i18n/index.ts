import type { Language, LocalizedList, LocalizedText } from '../types';
import { uiEn, type UiDictionary } from './ui-en';
import { uiHi } from './ui-hi';
import { uiKn } from './ui-kn';

export type { UiDictionary };

const dictionaries: Record<Language, UiDictionary> = {
  en: uiEn,
  hi: uiHi,
  kn: uiKn,
};

export function getUi(language: Language): UiDictionary {
  return dictionaries[language] ?? uiEn;
}

export function tText(text: LocalizedText, language: Language): string {
  return text[language] || text.en;
}

export function tList(list: LocalizedList, language: Language): string[] {
  return list[language] || list.en;
}
