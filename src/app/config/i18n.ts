import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import nextI18NextConfig from './next-i18next.config';
import i18nextHttpBackend from 'i18next-http-backend';

i18n
  .use(i18nextHttpBackend) // Add the HTTP backend
  .use(initReactI18next)
  .init({
    ...nextI18NextConfig.i18n,
    fallbackLng: nextI18NextConfig.i18n.defaultLocale,
    debug: process.env.NODE_ENV === 'development',
    interpolation: {
      escapeValue: false,
    },
    backend: {
      // lng is not really a string, so using String function to convert it to string
      loadPath: (lng: string) => {
        const language = String(lng).split('-')[0]; 
        return `/locales/${language}/{{ns}}.json`; // Use the split language code in the load path
      },
    },
    ns: ['common'], // The namespaces in translation files
    defaultNS: 'common', // The default namespace
  });

export default i18n;