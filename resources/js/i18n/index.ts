import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import enAdmin from './locales/en/admin.json';
import enCommon from './locales/en/common.json';
import enWebsite from './locales/en/website.json';
import hiAdmin from './locales/hi/admin.json';
import hiCommon from './locales/hi/common.json';
import hiWebsite from './locales/hi/website.json';

export const AVAILABLE_LOCALES = [
    { code: 'en', label: 'English', nativeLabel: 'English' },
    { code: 'hi', label: 'Hindi', nativeLabel: 'हिन्दी' },
] as const;

export type SupportedLocale = (typeof AVAILABLE_LOCALES)[number]['code'];

const initialLocale =
    (typeof window !== 'undefined' &&
        window.localStorage.getItem('maidora_locale')) ||
    'en';

void i18n.use(initReactI18next).init({
    lng: initialLocale,
    fallbackLng: 'en',
    defaultNS: 'common',
    ns: ['common', 'admin', 'website'],
    interpolation: {
        escapeValue: false,
    },
    resources: {
        en: {
            common: enCommon,
            admin: enAdmin,
            website: enWebsite,
        },
        hi: {
            common: hiCommon,
            admin: hiAdmin,
            website: hiWebsite,
        },
    },
});

export default i18n;
