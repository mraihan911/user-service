import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { DebugController } from '../debug/debug.controller';
import { SimulationService } from '../common/simulation.service';

@Module({
  controllers: [UsersController, DebugController],
  providers: [UsersService, SimulationService],
  exports: [UsersService],
})
export class UsersModule {}
