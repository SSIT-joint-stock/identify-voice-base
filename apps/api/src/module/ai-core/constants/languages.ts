export const TRANSLATION_LANGUAGES = [
  'zh', // Tiếng Trung giản thể
  'zh-Hant', // Tiếng Trung phồn thể
  'yue', // Tiếng Quảng Đông
  'en', // Tiếng Anh
  'fr', // Tiếng Pháp
  'de', // Tiếng Đức
  'it', // Tiếng Ý
  'pt', // Tiếng Bồ Đào Nha
  'es', // Tiếng Tây Ban Nha
  'nl', // Tiếng Hà Lan
  'pl', // Tiếng Ba Lan
  'cs', // Tiếng Séc
  'uk', // Tiếng Ukraina
  'ru', // Tiếng Nga
  'ar', // Tiếng Ả Rập
  'fa', // Tiếng Ba Tư
  'he', // Tiếng Do Thái
  'tr', // Tiếng Thổ Nhĩ Kỳ
  'hi', // Tiếng Hindi
  'bn', // Tiếng Bengali
  'ur', // Tiếng Urdu
  'gu', // Tiếng Gujarat
  'te', // Tiếng Telugu
  'mr', // Tiếng Marathi
  'ta', // Tiếng Tamil
  'ja', // Tiếng Nhật
  'ko', // Tiếng Hàn
  'th', // Tiếng Thái
  'vi', // Tiếng Việt
  'ms', // Tiếng Mã Lai
  'id', // Tiếng Indonesia
  'tl', // Tiếng Filipino
  'km', // Tiếng Khmer
  'my', // Tiếng Myanmar
  'lo', // Tiếng Lào
  'bo', // Tiếng Tây Tạng
  'kk', // Tiếng Kazakh
  'mn', // Tiếng Mông Cổ
  'ug', // Tiếng Duy Ngô Nhĩ
] as const;

export type TranslationLanguage = (typeof TRANSLATION_LANGUAGES)[number];

export const OCR_LANGUAGES = TRANSLATION_LANGUAGES;

export type OcrLanguage = TranslationLanguage;

export const SPEECH_TO_TEXT_LANGUAGES = TRANSLATION_LANGUAGES;

export type SpeechToTextLanguage = TranslationLanguage;
