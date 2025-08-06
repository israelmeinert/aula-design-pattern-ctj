# Singleton

    O Singleton é um padrão de projeto criacional que permite a você garantir que uma classe tenha apenas uma instância, enquanto provê um ponto de acesso global para essa instância.


## Prós

    - Você pode ter certeza que uma classe só terá uma única instância.
    - Você ganha um ponto de acesso global para aquela instância.
    - O objeto singleton é inicializado somente quando for pedido pela primeira vez.

## Contras
    - Viola o princípio de responsabilidade única. O padrão resolve dois problemas de uma só vez.
    - O padrão Singleton pode mascarar um design ruim, por exemplo, quando os componentes do programa sabem muito sobre cada um.
    - O padrão requer tratamento especial em um ambiente multithreaded para que múltiplas threads não possam criar um objeto singleton várias vezes.


https://refactoring.guru/pt-br/design-patterns/singleton