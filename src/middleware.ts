import { NextRequest, NextResponse } from 'next/server';

const PUBLIC_FILE = /\.(.*)$/; // Regex to exclude public files like _next, static, etc.
// Read the public URL from an environment variable
const PUBLIC_URL = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'; 

// Define locales and defaultLocale
const locales = ['fi', 'en', 'zh'];
const defaultLocale = 'fi';

function getLocale(request: NextRequest): string {
  const pathname = request.nextUrl.pathname;

  // Check if the pathname starts with a locale
  const pathnameLocale = locales.find((locale) => pathname.startsWith(`/${locale}`));
  return pathnameLocale || defaultLocale;
}

export function middleware(request: NextRequest) {
  const { nextUrl } = request;

  // DEBUGGING
  console.log("Time is now:", new Date().toISOString());
  console.log('Request URL:', request.url);
  console.log('Request Headers:', JSON.stringify([...request.headers.entries()], null, 2));

  const pathname = nextUrl.pathname;

  // Skip public files, API routes, or already localized routes
  if (
    PUBLIC_FILE.test(pathname) || 
    pathname.startsWith('/api') || 
    locales.some((locale) => pathname.startsWith(`/${locale}`))
  ) {
    return NextResponse.next();
  }

  // Get user's preferred locale or fallback to default
  const locale = getLocale(request);

  // Redirect only if the pathname is not already localized
  if (!locales.some((locale) => pathname.startsWith(`/${locale}`))) {
    // Use PUBLIC_URL for the redirect
    const redirectUrl = new URL(`/${locale}${pathname}`, PUBLIC_URL);

    // DEBUGGING
    console.log('pathname:', pathname);
    console.log('locale:', locale);
    console.log('PUBLIC_URL:', PUBLIC_URL);
    console.log('redirectUrl:', redirectUrl.toString());
    
    return NextResponse.redirect(redirectUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'], // Apply middleware to all routes
};
