import { PaymentStrategy } from './PaymentStrategy.ts';

export class CreditCardStrategy implements PaymentStrategy {
  calculateFee(amount: number): number {
    // Exemplo: Taxa de 3%
    return amount * 0.03;
  }
}
