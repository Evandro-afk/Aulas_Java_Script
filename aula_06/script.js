//função de validadação vai ser chamada pelo evento oniput do HTML//

function validarEmail() {

    //passo 1: capturar os elementos do DOM (tela)..............................................................................
    //cria uma variavel chamada emailInput, acessa o documento .HTML e "pega" o ele,emto pelo id "email."
    const emailInput = document.getElementById('email'); //fixo para validar qualquer coisa.
    const mensagemErro = document.getElementById('mensagemErro');
    const btnEnviar = document.getElementById('btnEnviar');

    //passo 2: verificar o valor aser validado..............................................................................
    const email = emailInput.value.trim(); //trim() remove os espaços em branco.

    //validação pra verificar se formato de email esta correto (email.com)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    let isvalido = false; // todo edereço de email vai ser invalodo, ATÉ QUE avalidação acuse que ele é valido.


    //Passo 3: Aplicar a regras de validação........................................................

    if (email === "") {//campo vazio n é erro, mas é invalido.
        mensagemErro.textContent = "Digite seu e-mail para continuar.";
    }
    else if (!emailRegex.test(email)) {
        mensagemErro.textContent = "E-mail inválido. Verifique o formato (exemplo@dominio.com).";

    }
    else {
        mensagemErro.textContent = "Email válido!"; // Limpa a mensagem de erro
        // btnEnviar.disabled = false; // Habilita o botão de envio
        isValidoEmail = true;
    }

    if (isValidoEmail && verificarSenha() && verificarConfirmarSenha()) {
        btnEnviar.disabled = false;
    } else {
        btnEnviar.disabled = true;
    }
}










validarEmail()

function validarSenha() {

    //passo 1: capturar os elementos do DOM (tela)..............................................................................
    //cria uma variavel chamada emailInput, acessa o documento .HTML e "pega" o ele,emto pelo id "email."


    const senhaInput = document.getElementById('senha'); //fixo para validar qualquer coisa.
    const confirmaSenhaInput = document.getElementById('confirmaSenha');
    const mensagemErroSenha = document.getElementById('mensagemErroSenha');
    const mensagemErroConfirmaSenha = document.getElementById('mensagemErroConfirmaSenha');
    const btnEnviar = document.getElementById('btnEnviar');




    const senha = senhaInput.value.trim();
    const confirmaSenha = confirmaSenhaInput.value.trim();
    const senhaRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;

    let isValidoSenha = true;
    let isValidoConfirmaSenha = true;


    //campo vazio n é erro, mas é invalido.
    if (senha === "") {
        mensagemErroSenha.textContent = "Digite sua senha.";
        btnEnviar.disabled = true;
    }
    else if (!senhaRegex.test(senha)) {
        mensagemErroSenha.textContent = "A senha deve ter pelo menos 8 caracteres, com uma letra maiúscula, uma minúscula, um número e um caractere especial.";
        btnEnviar.disabled = true;
    }
    else {
        mensagemErroSenha.textContent = "Senha válida!";

    }

    if (confirmaSenha === "") {
        mensagemErroConfirmaSenha.textContent = "Por favor, confirme sua senha.";
        btnEnviar.disabled = true;
    } else if (confirmaSenha !== senha) {
        mensagemErroConfirmaSenha.textContent = "As senhas não coincidem.";
        btnEnviar.disabled = false;
    } else {
        mensagemErroConfirmaSenha.textContent = "Senhas coincidem!";
    }
    if (isValidoSenha && isValidoConfirmaSenha && verificarEmail()) {
        btnEnviar.disabled = false;
    } else {
        btnEnviar.disabled = true;
    }
}

//verificaçôes
function verificarEmail() {
    const mensagemErroEmail = document.getElementById('mensagemErro');
    return !mensagemErroEmail.textContent.includes("inválido");
}
function verificarSenha() {
    const mensagemErroSenha = document.getElementById('mensagemErroSenha');
    return !mensagemErroSenha.textContent.includes("inválido");
}
function verificarConfirmarSenha() {
    const mensagemErroConfirmaSenha = document.getElementById('mensagemErroConfirmaSenha');
    return !mensagemErroConfirmaSenha.textContent.includes("inválido");
}

document.getElementById('cadastroForm').addEventListener('submit', function (event) {
    event.preventDefault();

    // Só envia se o botão de envio não estiver desabilitado
    if (!document.getElementById("btnEnviar").disabled) {
        alert('Cadastro enviado com sucesso!');

        // Limpar os campos de e-mail, senha e confirma senha
        document.getElementById('email').value = '';
        document.getElementById('senha').value = '';
        document.getElementById('confirmaSenha').value = '';

        // Limpar as mensagens de erro
        document.getElementById('mensagemErro').textContent = '';
        document.getElementById('mensagemErroSenha').textContent = '';
        document.getElementById('mensagemErroConfirmaSenha').textContent = '';

        // Desabilitar o botão de envio após envio
        document.getElementById('btnEnviar').disabled = true;
        // Passo 4: Fazer  =o envio do formulario e exibir um alerta de sucesso...................................................
document.getElementById('cadastroForm').addEventListener('submit', function (event) {
    event.preventDefault();
    if (!document.getElementById("btnEnviar").disabled) { // se o botão eviar estiver habilitado, significa que validação passou
    } alert('cadastro enviado com sucesso: ' + document.getElementById('email').value)

    emailInput.value = '';
    mensagemErro.textContent = '';
    btnEnviar.disabled = true;
})
    }
});




