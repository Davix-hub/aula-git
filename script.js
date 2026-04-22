function verificarLogin() {
    let usuario = document.getElementsById("usuario").value;
    let senha = document.getElementById("senha").value;
    let mensagem = document.getElementById("mensagem");

    // Usuário e senha corretos
    if (usuario === "davi" && senha === "1234") {
        mensagem.innerText = "Acesso Permitido!";
        mensagem.style.color = "green";

    // Usuário correto, senha errada
    } else if (usuario === "davi" && senha !== "1234") {
        mensagem.innerText = "Senha incorreta!";
        mensagem.style.color = "orange";

    // Campos vazios
    } else if (usuario === "" || senha === "") {
        mensagem.innerText = "Preencha todos os campos!";
        mensagem.style.color = "blue";

    // Usuário inexistente
    } else {
        mensagem.innerText = "Usuário não encontrado!";
        mensagem.style.color = "red";
    }
    

}