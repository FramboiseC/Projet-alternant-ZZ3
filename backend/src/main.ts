import { join } from 'node:path';
import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { AppModule } from './app/app.module.js';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  // Préfixe /api uniquement sur les routes JSON, pas sur les pages HTML
  app.setGlobalPrefix('api', {
    exclude: ['/', '/folder'],
  });

  // Fichiers statiques (ex. /styles.css depuis ./public)
  app.useStaticAssets(join(process.cwd(), 'public'));

  // Accès aux PDF (ex. /fichiers/contrat.pdf depuis ./fichiers)
  app.useStaticAssets(join(process.cwd(), 'fichiers'), {
    prefix: '/fichiers/',
  });

  // CORS avant listen() pour qu'il soit actif dès le démarrage
  app.enableCors({
    origin: process.env.FRONTEND_URL ?? 'http://localhost:5173',
  });

  const port = process.env.PORT ?? 3000;
  await app.listen(port);
  console.log(`Serveur démarré sur http://localhost:${port}`);
}

await bootstrap();