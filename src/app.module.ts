import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { RedisModule } from './redis/redis.module';
import { DemoModule } from './demo/demo.module';

@Module({
  imports: [RedisModule, DemoModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
