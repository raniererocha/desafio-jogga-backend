import { NestFactory } from '@nestjs/core';
import { AppModule } from './app/modules/app.module';
import { BadRequestException, ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
      exceptionFactory(errors) {
        const formattedErrors = errors.reduce((acc, error) => {
          if (error.constraints) {
            acc[error.property] = Object.values(error.constraints);
          }
          return acc;
        }, {});
        throw new BadRequestException({
          statusCode: 400,
          message: 'Validation Error',
          errors: formattedErrors,
        });
      },
    }),
  );
  app.enableCors();
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
