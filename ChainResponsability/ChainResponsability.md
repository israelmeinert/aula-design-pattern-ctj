# Chain of Responsibility

O Chain of Responsibility é um padrão de projeto comportamental que permite que você passe pedidos por uma corrente de handlers. Ao receber um pedido, cada handler decide se processa o pedido ou o passa adiante para o próximo handler na corrente.

![alt text](image.png)

## Prós
    - Você pode controlar a ordem de tratamento dos pedidos.
    - Princípio de responsabilidade única. Você pode desacoplar classes que invocam operações de classes que realizam operações.
    - Princípio aberto/fechado. Você pode introduzir novos handlers na aplicação sem quebrar o código cliente existente.
    Alguns pedidos podem acabar sem quebrar o código cliente existente.

## Contra
    - Alguns pedidos podem acabar sem tratamento.

https://refactoring.guru/pt-br/design-patterns/chain-of-responsibility