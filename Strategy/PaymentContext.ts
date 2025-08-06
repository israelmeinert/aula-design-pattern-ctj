
// PaymentContext.ts
import { PaymentStrategy } from './PaymentStrategy.ts';

export class PaymentContext {
  constructor(private strategy: PaymentStrategy) {}

  setStrategy(strategy: PaymentStrategy) {
    this.strategy = strategy;
  }

  calculateFee(amount: number): number {
    return this.strategy.calculateFee(amount);
  }
}