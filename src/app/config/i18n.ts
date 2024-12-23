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
      loadPath: '/locales/{{lng}}/{{ns}}.json', // The correct path pattern for your translation files
    },
    ns: ['common'], // The namespaces in translation files
    defaultNS: 'common', // The default namespace
    detection: {
      order: ['navigator'],
      lookupLanguage: (lng : string) => lng.split('-')[0], // This splits 'fi-FI' into 'fi'
    },
  });

export default i18n;