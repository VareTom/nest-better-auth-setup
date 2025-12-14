import { Injectable } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { EnvConfig } from './env.validation'

@Injectable()
export class AppConfigService {
  constructor(private configService: ConfigService<EnvConfig, true>) {}

  get port(): number {
    return this.configService.get('PORT', { infer: true })
  }

  get databaseUrl(): string {
    return this.configService.get('DATABASE_URL', { infer: true })
  }

  get isDev(): boolean {
    return this.configService.get('NODE_ENV', { infer: true }) !== 'production'
  }

  get nodeEnv(): string {
    return this.configService.get('NODE_ENV', { infer: true })
  }

  get secret(): string {
    return this.configService.get('SECRET', { infer: true })
  }

  get betterAuthUrl(): string {
    return this.configService.get('BETTER_AUTH_URL', { infer: true })
  }
}
