
// index.ts
import { PaymentContext } from './PaymentContext.ts';
import { CreditCardStrategy } from './CreditCardStrategy.ts';
import { BoletoStrategy } from './BoletoStrategy.ts';
import { PixStrategy } from './PixStrategy.ts';

const amount = 1000; // valor do pagamento

const context = new PaymentContext(new CreditCardStrategy());
console.log('Taxa cartão de crédito:', context.calculateFee(amount)); // 30

context.setStrategy(new BoletoStrategy());
console.log('Taxa boleto:', context.calculateFee(amount)); // 3

context.setStrategy(new PixStrategy());
console.log('Taxa Pix:', context.calculateFee(amount)); // 0


