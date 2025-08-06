# Observer

    O Observer é um padrão de projeto comportamental que permite que você defina um mecanismo de assinatura para notificar múltiplos objetos sobre quaisquer eventos que aconteçam com o objeto que eles estão observando.

## Prós
    - Princípio aberto/fechado. Você pode introduzir novas classes assinantes sem ter que mudar o código da publicadora (e vice versa se existe uma interface publicadora).

    - Você pode estabelecer relações entre objetos durante a execução.

## Contra
    -  Assinantes são notificados em ordem aleatória


https://refactoring.guru/pt-br/design-patterns/observer