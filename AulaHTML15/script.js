
function cadastrar(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const telefone = document.getElementById("telefone").value.trim();
    const cidade = document.getElementById("cidade").value.trim();

    const formulario = document.getElementById("formCadastro");
    const mensagem = document.getElementById("mensagem");

    if (
        nome.length < 3 ||
        email === "" ||
        telefone.length < 8 ||
        cidade.length < 2
    ) {
        alert("Por favor, preencha todos os campos corretamente.");
        return;
    }

    mensagem.textContent =
        "Cadastrado com sucesso! Seja bem-vindo(a), " + nome + "!";

    mensagem.hidden = false;

    formulario.reset();

    mensagem.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}
