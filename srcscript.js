let totalGeral = 0;
let listaTexto = "";
 
function verificarPagamento() {
    const forma = document.getElementById("formaPagamento").value;
    document.getElementById("parcelasContainer").style.display = forma == "0" ? "block" : "none";
}
 
function adicionar() {
    const produtoSelecionado = document.querySelector('input[name="produto"]:checked');
    const quantidade = Number(document.getElementById("quantidade").value);
 
    if (!produtoSelecionado) {
        alert("Selecione um produto!");
        return;
    }
 
    if (!quantidade || quantidade <= 0) {
        alert("Digite uma quantidade válida!");
        return;
    }
 
    let nomeProduto = "";
    let preco = 0;
 
    switch (produtoSelecionado.value) {
    case "1": nomeProduto = "System of a Down - Sugar"; preco = 130; break;
    case "2": nomeProduto = "Evanescence - Bring Me To Life"; preco = 350; break;
    case "3": nomeProduto = "Falling in Reverse - Good Girls Bad Guys"; preco = 280; break;
    case "4": nomeProduto = "Type O Negative - I Don't Wanna Be Me"; preco = 420; break;
    case "5": nomeProduto = "Limp Bizkit - Break Stuff"; preco = 200; break;
    case "6": nomeProduto = "Skillet - Monster"; preco = 250; break;
}
 
    const subtotal = preco * quantidade;
    totalGeral += subtotal;
 
    listaTexto += `${nomeProduto} - R$${preco} - ${quantidade}x = R$ ${subtotal.toFixed(2)} <br>`;
 
    document.getElementById("lista").innerHTML = listaTexto;
    document.getElementById("total").innerHTML = `Total: R$ ${totalGeral.toFixed(2)}`;
 
    document.getElementById("quantidade").value = "";
}
 
function finalizar() {
    if (totalGeral === 0) {
        alert("Adicione um produto antes de finalizar!");
        return;
    }
 
    const select = document.getElementById("formaPagamento");
    const desconto = Number(select.value);
    const formaTexto = select.options[select.selectedIndex].text;
 
    const valorFinal = totalGeral - (totalGeral * desconto);
    let infoParcelas = "";
 
    if (desconto === 0) {
    const parcelas = Number(document.getElementById("parcelas").value);

    if (!parcelas) {
        alert("Selecione o número de parcelas!");
        return;
    }

    const valorParcela = valorFinal / parcelas;
    infoParcelas = `<p>Parcelado em ${parcelas}x de R$ ${valorParcela.toFixed(2)}</p>`;
}
 
    document.querySelector(".resultados").innerHTML = `
        <h2>Compra Finalizada</h2>
 
        <p><strong>Produtos:</strong></p>
        <p>${listaTexto}</p>
 
        <p><strong>Forma de pagamento:</strong> ${formaTexto}</p>
 
        <p>Total: R$ ${totalGeral.toFixed(2)}</p>
        <p><strong>Total com desconto: R$ ${valorFinal.toFixed(2)}</strong></p>
 
        ${infoParcelas}
    `;
 
    totalGeral = 0;
    listaTexto = "";
    document.getElementById("lista").innerHTML = "";
    document.getElementById("total").innerHTML = "";
}