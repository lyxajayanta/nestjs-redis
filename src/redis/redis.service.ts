import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import Redis from 'ioredis';

@Injectable()
export class RedisService implements OnModuleInit, OnModuleDestroy {
    private client: Redis;

    async onModuleInit() {
        this.client = new Redis({
            host: '127.0.0.01',
            port: 6379,
        });

        console.log('✅ Redis connected');
    }

    async onModuleDestroy() {
        if (this.client) {
            await this.client.quit();
            console.log('✅ Redis disconnected');
        }
    }

    getClient(): Redis {
        return this.client;
    }
}
