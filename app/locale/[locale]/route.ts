import { type NextRequest, NextResponse } from "next/server";
import { isLocale, localeCookieName } from "@/lib/i18n/config";

const ONE_YEAR_SECONDS = 60 * 60 * 24 * 365;

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ locale: string }> }
) {
  const { locale } = await params;
  const destination = new URL("/", request.url);
  const response = NextResponse.redirect(destination);

  if (isLocale(locale)) {
    response.cookies.set(localeCookieName, locale, {
      path: "/",
      maxAge: ONE_YEAR_SECONDS,
      sameSite: "lax",
    });
  }

  return response;
}
