class DatabaseConnection {
  private static instance: DatabaseConnection;
  private connection: string;

  private constructor() {
    // Aqui simula uma conexão com banco
    this.connection = "Conexão estabelecida com o banco!";
  }

  public static getInstance(): DatabaseConnection {
    if (!DatabaseConnection.instance) {
      DatabaseConnection.instance = new DatabaseConnection();
    }
    return DatabaseConnection.instance;
  }

  public query(sql: string): void {
    console.log(`[DB] Executando: ${sql}`);
  }

  public getConnectionStatus(): string {
    return this.connection;
  }
}

// Uso:
const db1 = DatabaseConnection.getInstance();
const db2 = DatabaseConnection.getInstance();

db1.query("SELECT * FROM users");
console.log(db1.getConnectionStatus());

// Mostrando que é sempre a mesma instância:
console.log(db1 === db2); // true