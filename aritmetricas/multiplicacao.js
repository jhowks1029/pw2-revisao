const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Lê o primeiro número
rl.question('Digite o primeiro número: ', (num1) => {
  // Lê o segundo número
  rl.question('Digite o segundo número: ', (num2) => {
    // Converte para número e multiplica
    const soma = Number(num1) * Number(num2);

    console.log('A soma é:', soma);

    // Encerra a leitura
    rl.close();
  });
});