function run(inputVariable1, inputVariable2) {
	return "Hello BLiP"; //Return value will be saved as "Return value variable" field name
}

function run(resultado) {
    try {
        // Converte o texto da resposta para um objeto JSON
        var dados = JSON.parse(resultado);

        // Pega o valor do bitcoin em usd
        // A estrutura é: {"bitcoin": {"usd": 12345}}
        var preco = dados.bitcoin.usd;

        return preco; // Retorna só o número
    } catch(e) {
        return "Erro ao buscar preço";
    }
}