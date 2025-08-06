
// PixStrategy.ts
import { PaymentStrategy } from './PaymentStrategy.ts';

export class PixStrategy implements PaymentStrategy {
  calculateFee(amount: number): number {
    // Exemplo: Sem taxa para Pix
    return 0;
  }
}