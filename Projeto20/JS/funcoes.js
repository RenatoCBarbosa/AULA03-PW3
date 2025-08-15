document.getElementById('formIdade').addEventListener('submit', function(event) {
    event.preventDefault(); // Evita o recarregamento da página
    
    // Obtém os valores do formulário
    const idade = parseInt(document.getElementById('idade').value);
    const nome = document.getElementById('nome').value;
    
    // Chama a função para verificar a idade e exibir no textarea
    verificarIdade(idade, nome);
});

function verificarIdade(idade, nome, ) {
    const idadeMaior = document.getElementById('idadeMaior');
    const idadeMenor = document.getElementById('idadeMenor');
    idadeMenor.value = null;
    idadeMaior.value = null;
    if(idade<18)
    {
        idadeMenor.value = idade;
    }
    else
    {
        idadeMaior.value = idade;
    }
    
}