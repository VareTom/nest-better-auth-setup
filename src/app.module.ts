import { MiddlewareConsumer, Module } from '@nestjs/common'
import { AppController } from './app.controller'
import { AppService } from './app.service'
import { ConfigModule } from './config/config.module'
import { AuthModule } from '@thallesp/nestjs-better-auth'
import { betterAuth } from 'better-auth'
import { AppConfigService } from './config/app-config.service'
import { PrismaModule } from './prisma/prisma.module'
import { PrismaService } from './prisma/prisma.service'
import { prismaAdapter } from 'better-auth/adapters/prisma'
import LogsMiddleware from './middlewares/logs.middleware'
import { openAPI } from 'better-auth/plugins'

@Module({
  imports: [
    ConfigModule,
    PrismaModule,
    AuthModule.forRootAsync({
      imports: [ConfigModule, PrismaModule],
      inject: [AppConfigService, PrismaService],
      useFactory: (config: AppConfigService, prisma: PrismaService) => ({
        auth: betterAuth({
          hooks: {},
          emailAndPassword: { enabled: true },
          secret: config.secret,
          baseURL: config.betterAuthUrl,
          database: prismaAdapter(prisma, {
            provider: 'postgresql',
          }),
          plugins: [openAPI()],
        }),
      }),
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LogsMiddleware).forRoutes('*')
  }
}
