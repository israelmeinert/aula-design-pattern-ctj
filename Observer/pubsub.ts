// types.ts
type Callback = (...args: any[]) => void;


// EventBus.ts
class EventBus {
  private topics: Map<string, Callback[]> = new Map();

  public subscribe(topic: string, callback: Callback): void {
    if (!this.topics.has(topic)) {
      this.topics.set(topic, []);
    }
    this.topics.get(topic)!.push(callback);
  }

  public unsubscribe(topic: string, callback: Callback): void {
    const subscribers = this.topics.get(topic);
    if (subscribers) {
      this.topics.set(
        topic,
        subscribers.filter(cb => cb !== callback)
      );
    }
  }

  public publish(topic: string, ...args: any[]): void {
    const subscribers = this.topics.get(topic);
    if (subscribers) {
      for (const cb of subscribers) {
        cb(...args);
      }
    }
  }
}


// main.ts
const eventBus = new EventBus();

// Subscriber A
eventBus.subscribe('user:created', (user: any) => {
  console.log(`👤 A: Novo usuário criado: ${user.name}`);
});

// Subscriber B
eventBus.subscribe('user:created', (user: any) => {
  console.log(`📧 B: Enviando email de boas-vindas para ${user.email}`);
});

// Publisher
function createUser(name: string, email: string) {
  const user = { name, email };
  console.log(`✅ Usuário ${name} criado no sistema.`);
  eventBus.publish('user:created', user);
}

// Executando
createUser('Maria', 'maria@email.com');



// const callback = (user: any) => {
//   console.log(`🔥 Esse callback será removido.`);
// };

// eventBus.subscribe('user:created', callback);

// // Depois
// eventBus.unsubscribe('user:created', callback);
