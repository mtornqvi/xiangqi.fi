import { NextRequest, NextResponse } from 'next/server';
import { langs, defaultLang } from './app/config/languageConfig';

const PUBLIC_FILE = /\.(.*)$/; // Regex to exclude public files like _next, static, etc.
// Read the public URL from an environment variable
const PUBLIC_URL = process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000'; 

function getLang(request: NextRequest): string {
  const pathname = request.nextUrl.pathname;

  // Check if the pathname starts with a lang
  const pathnameLocale = langs.find((lang) => pathname.startsWith(`/${lang}`));
  return pathnameLocale ?? defaultLang;
}

export function middleware(request: NextRequest) {
  const { nextUrl } = request;

  const pathname = nextUrl.pathname;

  // Skip public files, API routes, or already localized routes
  if (
    PUBLIC_FILE.test(pathname) || 
    pathname.startsWith('/api') || 
    langs.some((lang) => pathname.startsWith(`/${lang}`))
  ) {
    return NextResponse.next();
  }

  // Get user's preferred lang or fallback to default
  const lang = getLang(request);

  // Use PUBLIC_URL for the redirect
  const redirectUrl = new URL(`/${lang}`, PUBLIC_URL);
  
  return NextResponse.redirect(redirectUrl);
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'], // Apply middleware to all routes
};
