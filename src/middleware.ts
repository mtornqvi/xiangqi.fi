import { NextRequest, NextResponse } from 'next/server';

const PUBLIC_FILE = /\.(.*)$/; // Regex to exclude public files like _next, static, etc.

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
  // DEBUGGING
  console.log("middleware is running");

  const { nextUrl } = request;
  const pathname = nextUrl.pathname;

  // Skip public files, API routes, or already localized routes
  if (
    PUBLIC_FILE.test(pathname) ||
    pathname.startsWith('/api') ) 
  {
    console.log("Skipping middleware for:", pathname);
    return NextResponse.next();
  }

  // Get user's preferred locale or fallback to default
  const locale = getLocale(request);
  // DEBUGGING
  console.log("Locale determined:", locale);

  // Redirect to locale-specific path if not already localized
  if (!locales.some((locale) => pathname.startsWith(`/${locale}`))) {
    const redirectUrl = new URL(`/${locale}`, nextUrl.origin);
    // DEBUGGING
    console.log("Redirecting to:", redirectUrl.toString());
    return NextResponse.redirect(redirectUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'], // Apply middleware to all routes
};