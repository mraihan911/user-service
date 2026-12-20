import { Injectable, Logger } from '@nestjs/common';

/**
 * SimulationService: alat bantu PENGUJIAN untuk mensimulasikan User Service yang lambat.
 * Dipakai untuk menguji skenario timeout (504) di Product Service.
 */
@Injectable()
export class SimulationService {
  private readonly logger = new Logger(SimulationService.name);
  private delayMs = 0;

  getDelay(): number {
    return this.delayMs;
  }

  setDelay(ms: number): void {
    this.delayMs = ms;
    this.logger.warn(`Simulasi delay respons diatur ke ${ms} ms`);
  }

  /** Menunda eksekusi sebesar delayMs (0 = tidak menunda). */
  async applyDelay(): Promise<void> {
    if (this.delayMs > 0) {
      this.logger.warn(`Menunda respons ${this.delayMs} ms (simulasi)`);
      await new Promise((resolve) => setTimeout(resolve, this.delayMs));
    }
  }
}
