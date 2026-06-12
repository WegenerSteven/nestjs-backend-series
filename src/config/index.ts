import { z } from 'zod';

const configSchema = z.object({
  port: z.number().default(3000),
  node_env: z.enum(['development', 'production']).default('development'),
  dbUser: z.string().default('postgres'),
  dbPassword: z.string().default(''),
  dbHost: z.string().default('localhost'),
  dbPort: z.number().default(5432),
  dbName: z.string().default('nestDB'),
  databaseUrl: z.string().default(''),
});

export type Config = z.infer<typeof configSchema>;

export default (): Config => {
  const nodeEnv = process.env.NODE_ENV as
    | 'development'
    | 'production'
    | undefined;

  const envConfig = {
    port: process.env.PORT ? parseInt(process.env.PORT, 10) : 3000,
    node_env: nodeEnv,
    dbUser: process.env.DBUSER,
    dbPassword: process.env.DBPASSWORD,
    dbHost: process.env.DBHOST,
    dbPort: process.env.DBPORT ? parseInt(process.env.DBPORT, 10) : undefined,
    dbName: process.env.DBNAME,
    databaseUrl: process.env.DATABASEURL,
  };
  return configSchema.parse(envConfig);
};
