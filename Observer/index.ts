// Observer.ts
interface Observer {
  update(stockName: string, newPrice: number): void;
}

// Subject.ts
interface Subject {
  attach(observer: Observer): void;
  detach(observer: Observer): void;
  notify(): void;
}

// Stock.ts
class Stock implements Subject {
  private observers: Observer[] = [];
  private _price: number;

  constructor(private name: string, price: number) {
    this._price = price;
  }

  public attach(observer: Observer): void {
    this.observers.push(observer);
  }

  public detach(observer: Observer): void {
    this.observers = this.observers.filter(obs => obs !== observer);
  }

  public notify(): void {
    for (const observer of this.observers) {
      observer.update(this.name, this._price);
    }
  }

  public setPrice(newPrice: number): void {
    if (this._price !== newPrice) {
      this._price = newPrice;
      console.log(`📈 [${this.name}] Novo preço: ${this._price}`);
      this.notify();
    }
  }

  public get price(): number {
    return this._price;
  }
}


// Investor.ts
class Investor implements Observer {
  constructor(private name: string) {}

  public update(stockName: string, newPrice: number): void {
    console.log(`🔔 ${this.name} foi notificado: ${stockName} agora custa ${newPrice}`);
  }
}

// main.ts
const appleStock = new Stock("AAPL", 150);

const investor1 = new Investor("Alice");
const investor2 = new Investor("Bob");

appleStock.attach(investor1);
appleStock.attach(investor2);

appleStock.setPrice(155);
appleStock.setPrice(160);

appleStock.detach(investor1);

appleStock.setPrice(170);
