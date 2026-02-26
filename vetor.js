const readline = require('node:readline/promises');
const { stdin: input, stdout: output } = require('node:process');

async function vetor() {
  const rl = readline.createInterface({ input, output });
  const numeros = [];
  let opcao;

  do {
    console.log('\n--- MENU ---');
    console.log('1 - Guardar número');
    console.log('2 - Mostrar posição do vetor');
    console.log('0 - Sair');

    opcao = Number(await rl.question('Escolha uma opção: '));

    if (opcao === 1) {
      const valor = Number(await rl.question('Digite um número: '));
      numeros.push(valor);
      console.log('Número guardado com sucesso!');
    }

    else if (opcao === 2) {
      const pos = Number(await rl.question('Digite a posição: '));

      if (pos >= 0 && pos < numeros.length) {
        console.log(`Valor na posição ${pos}: ${numeros[pos]}`);
      } else {
        console.log('Posição inválida!');
      }
    }

  } while (opcao !== 0);

  rl.close();
}

vetor();