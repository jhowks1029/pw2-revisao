let produtos = [
    { nome: "Arroz", preco: 10 },
    { nome: "Feijão", preco: 8 },
    { nome: "Macarrão", preco: 6 }
];

let nomesProdutos = produtos.map(p => p.nome);

console.log(nomesProdutos);

// exibe o resultado, e pode modificar o vetor
