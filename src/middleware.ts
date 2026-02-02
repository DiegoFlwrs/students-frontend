import { NextRequest, NextResponse } from "next/server";


export function middleware(request: NextRequest) {
  const token = request.cookies.get('token')?.value;
  const { pathname } = request.nextUrl;

  console.log('🔍 Middleware - Ruta:', pathname, 'Token:', !!token);

  // Rutas públicas
  if (pathname === '/login' || pathname === '/') {
    return NextResponse.next();
  }

  // Rutas protegidas
  if (pathname.startsWith('/dashboard')) {
    if (!token) {
      console.log('❌ Sin token, redirigiendo a login');
      return NextResponse.redirect(new URL('/login', request.url));
    }
    console.log('✅ Token encontrado, permitiendo acceso al dashboard');
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/login']
};