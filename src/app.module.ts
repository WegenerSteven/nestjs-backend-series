import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { join } from 'path';
import { config } from 'dotenv';
import { DepartmentsModule } from './modules/departments/departments.module';
import { EmployeesModule } from './modules/employees/employees.module';
import { DatabaseModule } from './database/database.module';

const NODE_ENV = process.env.NODE_ENV ?? 'development';

const envDir = join(__dirname, '..');

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      cache: true,
      expandVariables: true,
      load: [config],
      envFilePath: [
        join(envDir, `.env.${NODE_ENV}.local`),
        join(envDir, `.env.${NODE_ENV}`),
        join(envDir, '.env'),
      ],
    }),
    DepartmentsModule,
    DatabaseModule,
    EmployeesModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
