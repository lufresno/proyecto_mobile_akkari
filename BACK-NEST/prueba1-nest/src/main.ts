import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

//////////////MAIN.TS
async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
    }),
  );

  // 🔹 Esta línea arranca el servidor
  await app.listen(process.env.PORT ?? 3000);
  // process.env.PORT ?? 3000
  console.log(`🚀 Aplicación corriendo en http://localhost:3000`);
  // FIN
}

// Ejecuta el bootstrap para arrancar la aplicación
bootstrap();