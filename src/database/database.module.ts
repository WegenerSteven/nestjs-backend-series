import { Module, type OnApplicationShutdown, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ModuleRef } from '@nestjs/core';
import { Pool } from 'pg';
import { Config } from '../config';
import { DRIZZLE, DrizzleDB } from './database.constant';
import { drizzle } from 'drizzle-orm/better-sqlite3';
import * as schema from './schema';

const POOL = Symbol('PG_POOL');

// configure connection btn database and drizzle Orm
@Module({
  providers: [
    {
      provide: POOL,
      inject: [ConfigService],
      useFactory: (configService: ConfigService<Config, true>) => {
        const connectionString = configService.getOrThrow('databaseUrl', {
          infer: true,
        });
        return new Pool({ connectionString });
      },
    },
    {
      provide: DRIZZLE,
      inject: [POOL],
      useFactory: (pool: Pool): DrizzleDB => drizzle(pool, { schema }),
    },
  ],
  exports: [DRIZZLE],
})
export class DatabaseModule implements OnApplicationShutdown {
  private readonly logger = new Logger(DatabaseModule.name);

  constructor(private readonly moduleRef: ModuleRef) {}

  async onApplicationShutdown(): Promise<void> {
    const pool = this.moduleRef.get<Pool>(Pool, { strict: false });
    if (pool) {
      this.logger.log('closing PostgreSQL connection pool');
      await pool.end();
    }
  }
}
