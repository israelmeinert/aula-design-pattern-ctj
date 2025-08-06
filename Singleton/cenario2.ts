type AppConfig = {
  theme: string;
  language: string;
};

class ConfigurationManager {
  private static instance: ConfigurationManager;
  private config: AppConfig;

  private constructor() {
    // Configuração padrão
    this.config = { theme: "light", language: "en" };
  }

  public static getInstance(): ConfigurationManager {
    if (!ConfigurationManager.instance) {
      ConfigurationManager.instance = new ConfigurationManager();
    }
    return ConfigurationManager.instance;
  }

  public setConfig(config: Partial<AppConfig>): void {
    this.config = { ...this.config, ...config };
  }

  public getConfig(): AppConfig {
    return this.config;
  }
}

// Uso:
const config1 = ConfigurationManager.getInstance();
config1.setConfig({ theme: "dark" });

const config2 = ConfigurationManager.getInstance();
console.log(config2.getConfig()); // { theme: "dark", language: "en" }
console.log(config1 === config2); // true
