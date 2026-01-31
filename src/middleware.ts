import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

export default createMiddleware(routing);

export const config = {
  // Esta expresión regular ignora TODOS los archivos que tengan una extensión (como .xml, .txt, .png)
  // y todas las rutas internas de Next.js.
  matcher: [
    '/((?!api|_next/static|_next/image|metadata|favicon.ico|[\\w-]+\\.\\w+).*)',
    '/',
    '/(es|en)/:path*'
  ],
};