// Seleciona os elementos do formulário 


const amount = document.getElementById("amount")
// utilizar um evento 


// Captura o evento de input para formatar o valor 
amount.oninput = () => { 
    // obtem o valor atual do input e remove os caracteres nao numericos
    let value = amount.value.replace(/\D/g, "")

    // transforma o valor em centavos (exemplo 150/100 = 1.5)) que é equivalente a R$ 1,50
    value = Number(value)/100

    // atualiza o valor do input com o valor formatado
    amount.value = value
}

function formatCurrencyBRL(value){
    // formata o valor no padrão BRL (real brasileiro)
    value = value.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    })
    // retorna o valor formatado
    return value
}
    
