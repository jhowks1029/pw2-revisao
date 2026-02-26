const readline = require('node:readline/promises');
const { stdin: input, stdout: output } = require('node:process');

async function lacoFor() {
  const rl = readline.createInterface({ input, output });

  const n = Number(await rl.question('Digite um número: '));

  // laço for para criação da tabuada
  console.log(`\n--- Tabuada do ${n} ---`);
  for (let i = 1; i <= 10; i++) {
    console.log(`${n} * ${i} = ${n * i}`);
  }

  rl.close();
}

lacoFor();