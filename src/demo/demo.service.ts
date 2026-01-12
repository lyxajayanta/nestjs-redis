import { Injectable } from '@nestjs/common';
import { RedisService } from 'src/redis/redis.service';

@Injectable()
export class DemoService {
    constructor(private readonly redisService: RedisService) { }

    async setValue(key: string, value: string) {
        const redis = this.redisService.getClient();
        await redis.set(key, value);
        return { key, value };
    }

    async getValue(key: string) {
        const redis = this.redisService.getClient();
        const value = await redis.get(key);
        return { key, value };
    }
}
