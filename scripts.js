// Seleciona os elementos do formulário 


const amount = document.getElementById("amount")
// utilizar um evento 


// aceitando somente numeros no valor (regex)
amount.oninput = () => { 
    let value = amount.value.replace(/\D/g, "")

    amount.value = value
}
    
