const readline = require('node:readline/promises');
const { stdin: input, stdout: output } = require('node:process');

async function lacoDOWhile() {
  const rl = readline.createInterface({ input, output });

  const n = Number(await rl.question('Digite um número: '));

  console.log(`\n--- Tabuada do ${n} ---`);

  let i = 1; // contador

  // laco do While para a tabuada
  do {
    console.log(`${n} * ${i} = ${n * i}`);
    i++; // incremento
  } while (i <= 10);

  rl.close();
}

lacoDOWhile();