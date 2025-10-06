import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { JobApplication } from './job-application.entity';

export const databaseConfig: TypeOrmModuleOptions = {
  type: 'sqlite',
  database: 'techdirect.db',
  entities: [JobApplication],
  synchronize: true, // Only for development - set to false in production
  logging: true,
};
