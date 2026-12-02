let sacola = [];
let total = 0;

function adicionarSacola(nomeProduto, precoProduto) {
    if (nomeProduto.includes('Pizza')) {
        let checkboxes = document.querySelectorAll('input[type="checkbox"]:checked');
        let saboresSelecionados = 0;

        checkboxes.forEach(function(box) {
            if (box.checked) {
                saboresSelecionados++;
            }
        });

        if (saboresSelecionados === 0) {
            alert('Você deve selecionar pelo menos 1 sabor.');
            return;
        }

        if (saboresSelecionados < 2){
            precoProduto = precoProduto - 5;
        }
        
        if (saboresSelecionados >= 3){
            alert('Você deve escolher dois sabores no máximo!');
            return;
        }

        checkboxes.forEach(function(box){
            box.checked = false;
        });
    }

    let item = {nome: nomeProduto, preco: precoProduto};

    sacola.push(item);
    total += precoProduto;

    let lista = document.getElementById('lista-sacola');
    let itemLista = document.createElement('li');
    itemLista.textContent = nomeProduto + ' - R$ ' + precoProduto.toFixed(2);
    lista.appendChild(itemLista);

    document.getElementById('valor-total').textContent = total.toFixed(2);

    let pedidoJson = JSON.stringify(sacola);
    console.log(pedidoJson);
}