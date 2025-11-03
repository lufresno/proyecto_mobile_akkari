import { Global, Module } from '@nestjs/common';
import { Client } from 'pg';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

export const PG_CLIENT = 'PG_CLIENT';

@Global()
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath:
        process.env.NODE_ENV === 'prod'
          ? '.prod.env'
          : process.env.NODE_ENV === 'stg'
          ? '.stg.env'
          : '.env',
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        // prefer explicit env vars, fallback to configService
        const host =
          process.env.POSTGRES_HOST ||
          configService.get<string>('POSTGRES_HOST') ||
          configService.get<string>('postgres.host') ||
          'localhost';
        const port = Number(
          process.env.POSTGRES_PORT ||
            configService.get<number>('POSTGRES_PORT') ||
            configService.get<number>('postgres.port') ||
            5432,
        );
        const username =
          process.env.POSTGRES_USER ||
          configService.get<string>('POSTGRES_USER') ||
          configService.get<string>('postgres.user') ||
          process.env.USER ||
          'postgres';
        const password =
          process.env.POSTGRES_PASSWORD ||
          configService.get<string>('POSTGRES_PASSWORD') ||
          configService.get<string>('postgres.password') ||
          '';
        const database =
          process.env.POSTGRES_DB ||
          configService.get<string>('POSTGRES_DB') ||
          configService.get<string>('postgres.dbName') ||
          configService.get<string>('POSTGRES_DATABASE') ||
          'postgres';

        // debug log to confirm which user is used
        // (se puede quitar después)
        // eslint-disable-next-line no-console
        console.log('[DB] connecting as user:', username);

        const useSsl =
          (process.env.POSTGRES_SSL === 'true') ||
          (configService.get<string>('POSTGRES_SSL') === 'true') ||
          (process.env.PGSSLMODE === 'require') ||
          (configService.get<string>('PGSSLMODE') === 'require');

        const options: any = {
          type: 'postgres',
          host,
          port,
          username,
          password,
          database,
          synchronize: true,
          autoLoadEntities: true,
        };

        if (useSsl) {
          options.ssl = { rejectUnauthorized: false };
        }

        return options;
      },
    }),
  ],
  providers: [
    {
      provide: PG_CLIENT,
      useFactory: async (configService: ConfigService) => {
        const host =
          process.env.POSTGRES_HOST ||
          configService.get<string>('POSTGRES_HOST') ||
          'localhost';
        const port = Number(
          process.env.POSTGRES_PORT ||
            configService.get<number>('POSTGRES_PORT') ||
            5432,
        );
        const user =
          process.env.POSTGRES_USER ||
          configService.get<string>('POSTGRES_USER') ||
          'postgres';
        const password =
          process.env.POSTGRES_PASSWORD ||
          configService.get<string>('POSTGRES_PASSWORD') ||
          '';
        const database =
          process.env.POSTGRES_DB ||
          configService.get<string>('POSTGRES_DB') ||
          'postgres';

        // eslint-disable-next-line no-console
        console.log('[PG_CLIENT] connecting as user:', user);

        const useSsl =
          (process.env.POSTGRES_SSL === 'true') ||
          (configService.get<string>('POSTGRES_SSL') === 'true') ||
          (process.env.PGSSLMODE === 'require') ||
          (configService.get<string>('PGSSLMODE') === 'require');

        const client = new Client({
          host,
          port,
          user,
          password,
          database,
          ssl: useSsl ? { rejectUnauthorized: false } : false,
        });

        await client.connect();
        return client;
      },
      inject: [ConfigService],
    },
  ],
  exports: [PG_CLIENT, TypeOrmModule],
})
export class DatabaseModule {}