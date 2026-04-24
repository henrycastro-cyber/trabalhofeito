document.getElementById("formCadastro").addEventListener("submit", function(e) {
    e.preventDefault();

    let nome = document.getElementById("nome").value;
    let email = document.getElementById("email").value;
    let senha = document.getElementById("senha").value;

    if (nome === "" || email === "" || senha === "") {
        alert("Preencha todos os campos obrigatórios!");
        return;
    }

    if (!email.includes("@")) {
        alert("Digite um e-mail válido!");
        return;
    }

    if (senha.length < 6) {
        alert("A senha precisa ter pelo menos 6 caracteres!");
        return;
    }

    alert("Cadastro realizado com sucesso!");
});
