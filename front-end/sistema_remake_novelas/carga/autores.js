var autores = [];

/*
autores.push( {"id":  "1", "nomeCompleto": "Cassiano Gabus Mendes", 				  "nomeArtistico": "Cassiano Gabus Mendes", "genero": "2", "dataNascimento": "1927-07-29", "cidadeNatal": "SÃO PAULO", 				 "uf": "SP", 		"versoesNovelas": [], "imagemFoto": "CASSIANO_GABUS_MENDES.jpg", "imagemUpload": null} );
autores.push( {"id":  "2", "nomeCompleto": "Maria Adelaide Almeida Santos do Amaral", "nomeArtistico": "Maria Adelaide Amaral", "genero": "1", "dataNascimento": "1942-07-21", "cidadeNatal": "VALONGO", 				 "uf": "EXTERIOR", 	"versoesNovelas": [], "imagemFoto": "MARIA_ADELAIDE_AMARAL.jpg", "imagemUpload": null} );
autores.push( {"id":  "3", "nomeCompleto": "Glória Maria Rebelo Ferrante", 			  "nomeArtistico": "Glória Perez", 			"genero": "1", "dataNascimento": "1948-09-25", "cidadeNatal": "RIO DE JANEIRO", 		 "uf": "RJ", 		"versoesNovelas": [], "imagemFoto": "GLÓRIA_PEREZ.jpg", 		 "imagemUpload": null} );
autores.push( {"id":  "4", "nomeCompleto": "Silvio Eduardo de Abreu", 				  "nomeArtistico": "Silvio de Abreu", 		"genero": "2", "dataNascimento": "1942-12-20", "cidadeNatal": "SÃO PAULO", 				 "uf": "SP", 		"versoesNovelas": [], "imagemFoto": null, 						 "imagemUpload": null} );
autores.push( {"id":  "5", "nomeCompleto": "Alfredo de Freitas Dias Gomes", 	  	  "nomeArtistico": "Dias Gomes", 			"genero": "2", "dataNascimento": "1922-10-19", "cidadeNatal": "SÃO PAULO", 				 "uf": "SP", 		"versoesNovelas": [], "imagemFoto": "DIAS_GOMES.jpg", 			 "imagemUpload": null} );
autores.push( {"id":  "6", "nomeCompleto": "Janete Emmer Dias Gomes", 				  "nomeArtistico": "Janete Clair", 			"genero": "1", "dataNascimento": "1925-04-25", "cidadeNatal": "CONQUISTA", 				 "uf": "MG", 		"versoesNovelas": [], "imagemFoto": "JANETE_CLAIR.jpg", 		 "imagemUpload": null} );
autores.push( {"id":  "7", "nomeCompleto": "Cleide Freitas Alves Ferreira", 		  "nomeArtistico": "Ivani Ribeiro", 		"genero": "1", "dataNascimento": "1922-02-20", "cidadeNatal": "SÃO PAULO", 				 "uf": "SP", 		"versoesNovelas": [], "imagemFoto": "IVANI_RIBEIRO.jpg", 		 "imagemUpload": null} );
autores.push( {"id":  "8", "nomeCompleto": "João Emanuel Carneiro Silva", 			  "nomeArtistico": "João Emanuel Carneiro", "genero": "2", "dataNascimento": "1970-02-17", "cidadeNatal": "RIO DE JANEIRO", 		 "uf": "RJ", 		"versoesNovelas": [], "imagemFoto": null, 						 "imagemUpload": null} );
autores.push( {"id":  "9", "nomeCompleto": "Gilberto Tumscitz Braga", 				  "nomeArtistico": "Gilberto Braga", 		"genero": "2", "dataNascimento": "1945-11-01", "cidadeNatal": "RIO DE JANEIRO", 		 "uf": "RJ", 		"versoesNovelas": [], "imagemFoto": null, 						 "imagemUpload": null} );
autores.push( {"id": "10", "nomeCompleto": "Manoel Carlos Gonçalves de Almeida", 	  "nomeArtistico": "Manoel Carlos", 		"genero": "2", "dataNascimento": "1933-03-14", "cidadeNatal": "SÃO PAULO", 				 "uf": "SP", 		"versoesNovelas": [], "imagemFoto": "MANOEL_CARLOS.jpg", 		 "imagemUpload": null} );
autores.push( {"id": "15", "nomeCompleto": "Walcyr Rodrigues Carrasco", 			  "nomeArtistico": "Walcyr Carrasco", 		"genero": "2", "dataNascimento": "1951-12-01", "cidadeNatal": "BERNARDINO DE CAMPOS", 	 "uf": "SP", 		"versoesNovelas": [], "imagemFoto": null, 						 "imagemUpload": null} );
*/

function GETALL()
{
    let resultado = { "dados": [], "mensagem": null };

    jQuery.ajax
    ({
        type: "GET",
        dataType: "json",
        url: URL + "autor",
        async: false,
        success: function(data)
        {
			//debugger;
            data = data.sort((a, b) => a.nomeArtistico.localeCompare(b.nomeArtistico));
            for (let i = 0; i < data.length; i++)
                resultado.dados.push({ "Id": data[i]._id, "Nome": data[i].nomeArtistico.toUpperCase(), "ImagemFoto": data[i].imagemFoto });
        },
        error: function(e)
        {
			//debugger;
            console.log(e);
            resultado = { "dados": [], "mensagem": "ERRO INTERNO:\n" + e.message };
        }
    });

    return resultado;
}

function GET(ID)
{
	let resultado = { "dados": null, "mensagem": null };

	jQuery.ajax
	({
		type: "GET",
		dataType: "json",
		url: URL + "autor/" + ID,
		async: false,
		success: function (data)
		{
			//debugger;
			resultado.dados = data;
		},
		error: function (e)
		{
			//debugger;
			console.log(e);
			resultado = { "dados": e, "mensagem": "ERRO INTERNO:\n" + e.message };
		}
	});

	return resultado;
}

function GETPESSOA(CPF)
{
	let resultado = { "dados": null, "mensagem": null };

	jQuery.ajax
	({
		type: "GET",
		dataType: "json",
		url: URL + "pessoa/cpf/" + CPF,
		async: false,
		success: function (data)
		{
			//debugger;
			if (data.status == 200)
				resultado.dados = data.registro;
			else
				resultado.mensagem = data.mensagem;
		},
		error: function (e)
		{
			//debugger;
			resultado = { "dados": e, "mensagem": "ERRO INTERNO:\n" + e.message };
		}
	});

	return resultado;
}

function SAVE(typeAJAX, request)
{
	let response = { "dados": null, "mensagem": null, "status": null };
	//debugger;
	$.ajax
	({
		type: typeAJAX,
		contentType: "application/json",
		url: URL + "autor/" + (typeAJAX == "PATCH" ? request._id : ""),
		data: JSON.stringify(request),
		async: false,
		success: function (data)
		{
			//debugger;
			response = { "dados": data.registro, "mensagem": data.mensagem, "status": data.status };
		},
		error: function (e)
		{
			//console.log(e);
			debugger;
			response = { "dados": e, "mensagem": "ERRO INTERNO:\n" + e.responseText, "status": 500 };
		}
	});

	return response;
}

async function SAVEIMAGE(_id, imagemFoto)
{
    let response = { dados: null, mensagem: null };

    if (!imagemFoto)
    {
        response.mensagem = "Nenhuma imagem selecionada.";
        return response;
    }

    const formData = new FormData();

    // imagemFoto deve ser um objeto File
    formData.append("imagem", imagemFoto);

    try
    {
		debugger;
        const data = await $.ajax
        ({
            type: "PATCH",
            url: URL + "autor/" + _id + "/imagem",
            data: formData,

            // Fundamental para o envio de arquivos
            processData: false,
            contentType: false,

            success: function(data)
            {
				debugger;
		        response = { dados: data.registro, mensagem: data.mensagem };
				//alert(response.mensagem);
            }
        });
    }
    catch (e)
    {
		debugger;
        response = { dados: e, mensagem: "ERRO INTERNO:\n" + e.responseText };
    }

	return response;
}

async function DELETE(_id)
{
    const response = await fetch(URL + "autor/" + _id, { method: "DELETE" });
    if (!response.ok)
        throw new Error("Erro HTTP: " + response.status);
    return await response.json();
}

function geraNumeroRomano(numero)
{
	const valores = [1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1];
	const simbolos = ["M", "CM", "D", "CD", "C", "XC", "L", "XL", "X", "IX", "V", "IV", "I"];
	let resultado = "";

	for (let i = 0; i < valores.length; i++)
	{
		while (numero >= valores[i])
		{
			resultado += simbolos[i];
			numero -= valores[i];
		}
	}

	return resultado;
}

function geraCPFMock()
{
	const agora = new Date();
	const formato = "AAABBBCCCDD";
	const min = 100;
	const max = 999;
	const sequencial = Math.floor(Math.random() * (max - min) + min) + 1;
	const data = agora.toLocaleDateString('pt-BR');
	let resultado = formato;

	resultado = resultado.replace("AAABBB", data.substring(6,10) + data.substring(3,5));
	resultado = resultado.replace("CCCDD", data.substring(0,2) + sequencial.toString());
	resultado = resultado.substring(0,3)+"."+resultado.substring(3,6)+"."+resultado.substring(6,9)+"-"+resultado.substring(9,11);
	return resultado;
}

function geraNomeCompletoMock()
{
	const min = 1;
	const max = (new Date()).getFullYear();
	const numero = Math.floor(Math.random() * (max - min) + min) + 1;
	return "AUTOR " + geraNumeroRomano(numero) + " - " + numero.toString();
}