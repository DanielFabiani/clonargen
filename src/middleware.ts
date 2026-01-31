import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

export default createMiddleware(routing);

export const config = {
  // Se actualiza el matcher para excluir archivos estáticos y permitir sitemap/robots
  matcher: [
    // Match todos los pathnames que deberían ser internacionalizados
    '/',
    '/(es|en)/:path*',

    // EXCEPCIÓN: No aplicar el middleware a estos archivos
    '/((?!api|_next/static|_next/image|sitemap.xml|robots.txt|favicon.ico).*)'
  ]
};