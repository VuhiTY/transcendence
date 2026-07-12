import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { static as serveStatic } from 'express';
import { join } from 'path';
import cookieParser = require('cookie-parser');

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.use(cookieParser());
  // serves dir uploads/  static -> access in /uploads/<filename>
  app.use('/uploads', serveStatic(join(process.cwd(), 'uploads')));

  console.log('[main] CORS origin (LINK):', process.env.LINK);
  app.enableCors({
	origin: process.env.LINK,
	credentials: true,
  });
  await app.listen(process.env.PORT ?? 3000, '0.0.0.0');
}
bootstrap();
