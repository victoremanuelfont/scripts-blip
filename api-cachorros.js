function run(inputVariable1, inputVariable2) {
	return "Hello BLiP"; //Return value will be saved as "Return value variable" field name
}

function run(respostaDog) {
    try {
        var dados = JSON.parse(respostaDog);
        return dados.message; // Pega o link da foto
    } catch(e) {
        return "https://via.placeholder.com/150"; // Imagem de backup
    }
}