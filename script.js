let ordens = JSON.parse(localStorage.getItem("ordens")) || [];

function salvar() {
    localStorage.setItem("ordens", JSON.stringify(ordens));
}

function adicionarOS() {
    const cliente = document.getElementById("cliente").value;
    const equipamento = document.getElementById("equipamento").value;
    const descricao = document.getElementById("descricao").value;
    const status = document.getElementById("status").value;

    if (!cliente || !equipamento) {
        alert("Preencha os campos com os dados!");
        return;
    }

    const os = {
        cliente,
        equipamento,
        descricao,
        status
    };

    ordens.push(os);
    salvar();
    listar();
}

function listar() {
    const tabela = document.getElementById("tabelaOS");
    tabela.innerHTML = "";

    ordens.forEach((os, index) => {
        tabela.innerHTML += `
            <tr>
                <td>${os.cliente}</td>
                <td>${os.equipamento}</td>
                <td>${os.descricao}</td>
                <td>${os.status}</td>
                <td>
                    <button onclick="remover(${index})">Excluir</button>
                </td>
            </tr>
        `;
    });
}

function remover(index) {
    ordens.splice(index, 1);
    salvar();
    listar();
}

listar();