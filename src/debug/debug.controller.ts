import { Controller, Get, Put, Param, ParseIntPipe, BadRequestException } from '@nestjs/common';
import { SimulationService } from '../common/simulation.service';

/**
 * DebugController: endpoint khusus pengujian (bukan bagian fitur utama).
 *   PUT /debug/delay/6000  -> GET /users/:id akan menunggu 6000 ms
 *   PUT /debug/delay/0     -> kembali normal
 */
@Controller('debug')
export class DebugController {
  constructor(private readonly simulation: SimulationService) {}

  @Get('delay')
  getDelay() {
    return { delayMs: this.simulation.getDelay() };
  }

  @Put('delay/:ms')
  setDelay(@Param('ms', ParseIntPipe) ms: number) {
    if (ms < 0 || ms > 60000) {
      throw new BadRequestException('ms harus antara 0 sampai 60000');
    }
    this.simulation.setDelay(ms);
    return { delayMs: ms };
  }
}
