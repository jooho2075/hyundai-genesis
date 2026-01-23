import { NextResponse } from 'next/server';

const parameters = ['engine', 'drivetrain', 'sport']

export default function proxy(req) {
  const url = req.nextUrl;

  // 특정 경로만 적용
  if (url.pathname.startsWith('/bespoke')) {
    let shouldRedirect = false;

    parameters.forEach((param) => {
      if (!url.searchParams.has(param)) {
        url.searchParams.set(param, 'B');
        shouldRedirect = true;
      }
    });

    if (shouldRedirect) 
        return NextResponse.redirect(url);
  }

  return NextResponse.next();
}