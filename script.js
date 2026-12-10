async function buscarUsuario() {

    const nomeUsuario = document.getElementById("usuario").value.trim();

    const resultado = document.getElementById("resultado");
    const mensagem = document.getElementById("mensagem");

    if (nomeUsuario === "") {
        mensagem.textContent = "Digite um nome de usuário!";
        resultado.style.display = "none";
        return;
    }

    mensagem.textContent = "Buscando usuário...";
    resultado.style.display = "none";

    try {

        const resposta = await fetch(
            `https://api.github.com/users/${encodeURIComponent(nomeUsuario)}`
        );

        if (!resposta.ok) {
            throw new Error("Usuário não encontrado!");
        }

        const usuario = await resposta.json();

        resultado.innerHTML = `
            <img src="${usuario.avatar_url}" alt="Foto do perfil">

            <h2>${usuario.name || usuario.login}</h2>

            <p class="login">@${usuario.login}</p>

            <p class="bio">
                ${usuario.bio || "Este usuário não possui biografia."}
            </p>

            <div class="informacoes">

                <div class="info">
                    <strong>${usuario.followers}</strong>
                    Seguidores
                </div>

                <div class="info">
                    <strong>${usuario.following}</strong>
                    Seguindo
                </div>

                <div class="info">
                    <strong>${usuario.public_repos}</strong>
                    Repositórios
                </div>

            </div>

            <div class="detalhes">

                <p> Localização: ${usuario.location || "Não informada"}</p>

                <p> Empresa: ${usuario.company || "Não informada"}</p>

                <p> Conta criada em:
                    ${new Date(usuario.created_at).toLocaleDateString("pt-BR")}
                </p>

            </div>

            <a href="${usuario.html_url}" target="_blank" rel="noopener noreferrer" class="link">
                Acessar perfil no GitHub
            </a>
        `;

        resultado.style.display = "block";
        mensagem.textContent = "";

    } catch (erro) {

        mensagem.textContent = erro.message;
        resultado.style.display = "none";

    }
}

function limparPesquisa() {

    document.getElementById("usuario").value = "";

    document.getElementById("resultado").innerHTML = "";

    document.getElementById("resultado").style.display = "none";

    document.getElementById("mensagem").textContent = "";

}