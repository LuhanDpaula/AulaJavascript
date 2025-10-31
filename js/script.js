//comentário


/*
COMENTÁRIO
COM
VÁRIAS
LINHAS
*/

//exibe um alerta na tela do usuário

//alert("olá mundo");


//exibe dados do console do navegador(serve para depuração)
console.log("olá");
console.warn("amarelo");
console.error("vermelho");

//para criar variáveis usamos o var, let e const
// var é uma forma primitiva e tem escopo global(evitar)
var texto ="um texto";
console.log("variavel texto: " + texto);

//let tem escopo local e é mais indicado
let ano= 2025;
console.log("variavel ano:", ano);

//const cria um valor que jamais poderá ser alterado
const pi = 3.14;
console.log("variavel pi: " + pi, "sempre usam isso pra const");


/*
o JS é fracamento tipado, ou seja, não falamos o tipo da variavel e ela poder mudar
de tipo bastando passar um novo valor para ela

no JS não existe explicitamente float e int, tudo é number
*/

//podemos transportar um elemento do HTML para o JS
//usamos a função getElementById ou similar
// a página como um todo é chamada de document e tudo vem dela
let nome = document.getElementById('nome');
let faculdade = document.getElementById('faculdade');
let nascimento = document.getElementById('nascimento');
let cor = document.getElementById('cor');
let resultado = document.getElementById('resultado');


/**
 * 
 * O JS ao abrir uma página mapeia toda a página de internet e transforma
 * tudo em varáveis ramificadas (objetos)
 * 
 * o document possui todo o HTML da página mapeado como propriedades
 * exemplo de como pegar todo o body da página: document.body
 * 
 */

document.title ="Forms";

console.error(resultado.innerHTML);

function calcularIdade(){
    let idade = ano- nascimento.value;
    let textoResultado = `você nasceu em <b>${nascimento.value}</b>, estamos em ${ano} então você tem ${idade}!`
    console.log(textoResultado);
    resultado.innerHTML = textoResultado
}

function trocarCorPagina(){
    document.body.style.backgroundColor = cor.value;
}
