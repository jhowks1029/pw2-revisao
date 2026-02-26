const readline = require('node:readline/promises');
const { stdin: input, stdout: output } = require('node:process');

async function lacoWhile() {
  const rl = readline.createInterface({ input, output });

  const n = Number(await rl.question('Digite um número: '));

  console.log(`\n--- Tabuada do ${n} ---`);
  // laço while para criação da tabuada

  let i = 1; // contador
  while (i <= 10) {
    console.log(`${n} * ${i} = ${n * i}`);
    i++; //incremento
  }

  rl.close();
}

lacoWhile();