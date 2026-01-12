import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { DemoService } from './demo.service';

@Controller('demo')
export class DemoController {
    constructor(private readonly demoService: DemoService) { }

    @Post(':key')
    setValue(@Param('key') key: string, @Body('value') value: string) {
        return this.demoService.setValue(key, value);
    }

    @Get(':key')
    getValue(@Param('key') key: string) {
        return this.demoService.getValue(key);
    }
}
