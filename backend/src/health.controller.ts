import { Controller, Get } from '@nestjs/common';
import { ZbdService } from './zbd/zbd.service';

@Controller('health')
export class HealthController {
  constructor(private readonly zbd: ZbdService) {}

  @Get()
  health() {
    return { status: 'ok', service: 'metal-tytans-api', timestamp: new Date().toISOString() };
  }

  @Get('integrations')
  integrations() {
    return { zbd: this.zbd.publicStatus() };
  }
}
