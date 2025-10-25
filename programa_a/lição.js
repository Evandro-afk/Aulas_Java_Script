
/*entrada de dados */
const readline = require("readline")
/*Importando um modulo que permite ler a entrada do usuario */
const r1 = readline.createInterface({
    input: process.stdin,
    output: process.stdout

})

/*pergunta */
r1.question("Digite sua nota: ", function(nota){
    /*conversão de nota */
    nota = Number(nota);

    if(nota >= 5 ) {
     console.log("Você passou! Até a procima."); console.log(); console.log("nota foi:",nota)
    
     } else {
     console.log("Reprovado! Até a proxima."); console.log(); console.log("nota foi:",nota) 
    }

r1.close();
} )

