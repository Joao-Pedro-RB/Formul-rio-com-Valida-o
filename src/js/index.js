//pegar o btn e add um eventlistner para iniciar o processo de validação
//quando clicar em enviar, verificar se o valor dos inputas esta preenchido
    // Se não estiver, adicionar uma borda vermelha indicando um campo obrigatório.
    //É necessário tirar o esconder que está no texto do campo obrigatório.
//Se estiver todos os campos preenchidos, colocar uma borda verde em todos os inputs.


const inputs = document.querySelectorAll('.validar')
const btn = document.getElementById('btn')

    btn.addEventListener('click', function () {
        inputs.forEach(input =>{
            const valorDoInput = input.value
            
            if (valorDoInput) {
                input.nextElementSibling.classList.add('esconder')
                input.classList.add('verificado')
            } else {
                input.nextElementSibling.classList.remove('esconder')
                input.classList.add('nao-verificado')
            }
        })
    })
