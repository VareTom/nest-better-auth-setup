import { NestFactory } from '@nestjs/core'
import { AppModule } from './app.module'
import { Logger, ValidationPipe } from '@nestjs/common'
import { AppConfigService } from './config/app-config.service'

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    bodyParser: false,
    logger: ['log', 'warn', 'error'],
  })
  const config = app.get(AppConfigService)

  app.enableCors({
    credentials: true,
    origin: [config.betterAuthUrl],
  })
  app.useGlobalPipes(new ValidationPipe({ transform: true }))

  const port = config.port
  await app.listen(port)

  Logger.log(`🚀 Application is running on: http://localhost:${port}`)
}

void bootstrap()
