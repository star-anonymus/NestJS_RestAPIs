import { Module } from '@nestjs/common';
import { HealthController } from './health.controller';
import { HealthService } from './health.service';

@Module({
  controllers: [HealthController],
  providers: [HealthService],   // ✅ service add
  exports: [HealthService],     // ✅ agar bahar use karna ho
})
export class HealthModule {}
