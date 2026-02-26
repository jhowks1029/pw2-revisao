const readline = require('node:readline/promises');
const { stdin: input, stdout: output } = require('node:process');

async function switchCase() {
  const rl = readline.createInterface({ input, output });

  let opcao;

  do {
    console.log('\n--- CALCULADORA ---');
    console.log('1 - Somar');
    console.log('2 - Subtrair');
    console.log('3 - Multiplicar');
    console.log('4 - Dividir');
    console.log('0 - Sair');

    opcao = Number(await rl.question('Escolha uma opção: '));

    if (opcao >= 1 && opcao <= 4) {
      const n1 = Number(await rl.question('Digite o primeiro número: '));
      const n2 = Number(await rl.question('Digite o segundo número: '));

      switch (opcao) {
        case 1:
          console.log(`Resultado: ${n1 + n2}`);
          break;
        case 2:
          console.log(`Resultado: ${n1 - n2}`);
          break;
        case 3:
          console.log(`Resultado: ${n1 * n2}`);
          break;
        case 4:
          if (n2 !== 0) {
            console.log(`Resultado: ${n1 / n2}`);
          } else {
            console.log('Não é possível dividir por zero!');
          }
          break;
      }
    }

  } while (opcao !== 0);

  console.log('Programa encerrado.');
  rl.close();
}

switchCase();