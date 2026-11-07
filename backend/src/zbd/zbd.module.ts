import { Module } from '@nestjs/common';
import { ZbdService } from './zbd.service';

@Module({ providers: [ZbdService], exports: [ZbdService] })
export class ZbdModule {}
