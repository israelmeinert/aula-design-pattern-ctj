// PaymentStrategy.ts
export interface PaymentStrategy {
    calculateFee(amount: number): number;
    }