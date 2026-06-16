import { Module } from '@nestjs/common';
import { HttpModule, HttpService } from '@nestjs/axios';
import { ConfigModule } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';
import * as Joi from 'joi';

import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { ProductsModule } from './products/products.module';
import { DatabaseModule } from './database/database.module';
import { enviroments } from './enviroments';
import config from './config';

type Environment = keyof typeof enviroments;
const nodeEnv = (process.env.NODE_ENV ?? 'dev') as Environment;

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: enviroments[nodeEnv] || '.env',
      load: [config],
      isGlobal: true,
    }),
    UsersModule,
    ProductsModule,
    DatabaseModule
  ],
})
export class AppModule {}

