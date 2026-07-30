// main.js - Código JavaScript principal do site

document.addEventListener('DOMContentLoaded', function() {
    // Código para inicializar funcionalidades do site

    // Exemplo de interação: exibir uma mensagem ao clicar em um botão
    const button = document.getElementById('meuBotao');
    if (button) {
        button.addEventListener('click', function() {
            alert('Botão clicado!');
        });
    }

    // Função para carregar dados do arquivo JSON
    function carregarDados() {
        fetch('../data/site.json')
            .then(response => response.json())
            .then(data => {
                console.log(data);
                // Aqui você pode manipular os dados e atualizar o DOM conforme necessário
            })
            .catch(error => console.error('Erro ao carregar os dados:', error));
    }

    carregarDados();
});