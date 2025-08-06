// BoletoStrategy.ts
import { PaymentStrategy } from './PaymentStrategy.ts';

export class BoletoStrategy implements PaymentStrategy {
  calculateFee(amount: number): number {
    // Exemplo: Taxa fixa de R$ 3
    return 3;
  }
}
