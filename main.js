
function calcularIMC(peso, altura){
    return peso / (altura**2)
}

function classificacaoIMC(imc){
    if (imc < 18.5){
        return "Abaixo do Peso!"
    }
    else if (imc < 24.9){
        return "Peso Normal!"
    }
    else if (imc < 29.9){
        return "Excesso de Peso!"
    }
    else if (imc < 34.9){
        return "Obesidade Classe 1"
    }
    else if (imc < 39.9){
        return "Obesidade Classe 2"
    }
    else (imc >= 40.0)
        return "Obesidade Classe 3"
}
const peso = 80 
const altura = 1.54

const imc = calcularIMC(peso, altura)

const classificacao = classificacaoIMC(imc)

console.log("Classificação: " + classificacao)