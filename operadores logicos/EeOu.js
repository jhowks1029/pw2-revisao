let idade = 17;
let temAutorizacao = true;
let estaAcompanhado = true;

if ((idade >= 18 || temAutorizacao) && estaAcompanhado) {
    console.log("Entrada permitida");
} else {
    console.log("Entrada negada");
}