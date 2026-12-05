function login(){
    const log_email = projeto1.getElementById(email).value;
    const log_senha = projeto1.getElementById(senha).value;

    const email_correto = "usuario@gmail.com"
    const senha_correta = "123456"

    if ( log_email == email_correto && log_senha == senha_correta){
        window.location.href = "home.html"
    }
    else{
        mensagem.innerText = "E-mail ou senha inválidos!";
    }
}