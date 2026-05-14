// let condicao=true;

// if (condicao) {

// } else {

// }

const idade = Number(prompt ("Digite sua idade:"));
if (idade<18) {
    alert ("Só a partir de 18 anos que pode tirar carteiro") ;
} 
else
{
    let habilitacao = prompt ("Tem habilitação (S/N): ");

    if (habilitacao.toUpperCase() == "S") {
        alert ("Você quer renova?");
    }
    else
    {
        alert ("Você pode tirar a carteira");

    }
}

