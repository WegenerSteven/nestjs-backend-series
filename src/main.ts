import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { NestExpressApplication } from '@nestjs/platform-express';
import { ConfigService } from '@nestjs/config';
import { Config } from './config';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  app.enableShutdownHooks();

  //get the configService from the app's DI container
  const configService = app.get(ConfigService<Config>);

  const port = configService.getOrThrow<string>('port', { infer: true });

  await app.listen(port);

  console.log(`Server running on port ${port}`);
}
void bootstrap();
