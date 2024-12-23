import { AppProps } from "next/app";
import { appWithTranslation } from "next-i18next";

const MyApp = ({ Component, pageProps }: AppProps) => (
  <Component {...pageProps} />
);

// appWithTranslation HOC is primarily responsible for adding a I18nextProvider.
export default appWithTranslation(MyApp);
