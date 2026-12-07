var novelas = [];

/*novelas.push( { "id":  79, "titulo": "A SOMBRA DE REBECCA", 			"autorOriginal": null, "autorAtual": null, "dadosVersoes": [], "dadosPersonagens": [], "sinopse": null } );
novelas.push( { "id": 103, "titulo": "A SUCESSORA", 					"autorOriginal": null, "autorAtual": null, "dadosVersoes": [], "dadosPersonagens": [], "sinopse": null } );
novelas.push( { "id":  71, "titulo": "A VIAGEM", 						"autorOriginal": null, "autorAtual": null, "dadosVersoes": [], "dadosPersonagens": [], "sinopse": null } );
novelas.push( { "id": 130, "titulo": "ÁGUA VIVA", 						"autorOriginal": null, "autorAtual": null, "dadosVersoes": [], "dadosPersonagens": [], "sinopse": null } );
novelas.push( { "id":  70, "titulo": "AMOR COM AMOR SE PAGA", 			"autorOriginal": null, "autorAtual": null, "dadosVersoes": [], "dadosPersonagens": [], "sinopse": null } );
novelas.push( { "id":  78, "titulo": "ANASTÁCIA, A MULHER SEM DESTINO", "autorOriginal": null, "autorAtual": null, "dadosVersoes": [], "dadosPersonagens": [], "sinopse": null } );
novelas.push( { "id":  40, "titulo": "ANJO MAU", 						"autorOriginal": null, "autorAtual": null, "dadosVersoes": [], "dadosPersonagens": [], "sinopse": "O \"anjo mau\", da história é Nice (Susana Vieira) uma moça pobre, bonita e ambiciosa que não se conforma com profissões mais humildes como operária e balconista, sendo sempre despedida por displicência. Vive num bairro modesto com a sua família adotiva: a mãe Alzira (Wanda Lacerda), mulher batalhadora e sofrida com quem sempre vive em atrito; o irmão mais novo Luiz Carlos (Mário Gomes), que lhe tem verdadeira adoração, lindo e galanteador que também não fica em nenhum emprego; sua irmã mais nova Antônia (Kátia D'Angelo), conhecida como Toninha, jovem generosa e sem grandes ambições; e o pai Augusto (José Lewgoy), homem engraçado, que é metido a saber tudo e comete muitas gafes já que suas explicações são sempre confusas. Todos se aproveitam da sua ingenuidade para fazer piadas, mas ele não se importa com as gozações.\nAugusto, há anos, é motorista da tradicional família Medeiros e consegue para sua filha a oportunidade de trabalhar como babá de Edinho (Eric Gomes Barbosa), filho da temperamental dondoca Stella (Pepita Rodrigues) com o insosso Getúlio (Osmar Prado), executivo subjugado pela esposa. Getúlio se casou com Stella disposto a dar o golpe do baú mas acabou se afeiçoando a ela. No entanto, esconde sua verdadeira origem, mandando dinheiro regularmente para sua mãe, a fofoqueira Carmem (Gilda Sarmento) e sua irmã, a atrapalhada Teresa (Neila Tavares), vizinhas e amigas da família de Nice. Teresa, por sua vez, sofre por namorar o mecânico Júlio (Zanoni Ferrite), filho da simplória Manoela (Lídia Vani), cozinheira dos Medeiros, o rapaz é apaixonado por Nice desde a adolescência. Por acreditar que não possui atrativos suficientes para competir com a amiga, prefere sofrer calada. O rapaz, que emprega Luiz Carlos em sua oficina, já tentou de todas as maneiras conquistar Nice, mas ela sempre se esquiva.\nNice, imaginando que esta pode ser sua chance de ascender socialmente, aproveita as descobertas que faz na mansão para fomentar intrigas e tentar se aproximar de Rodrigo (José Wilker), homem sedutor e carinhoso, por quem acaba realmente se apaixonando. É o primogênito de Edmundo Medeiros (Hemílcio Fróes), empresário sério que se preocupa com o futuro dos negócios, pois não considera os filhos - Rodrigo, Ricardo (Luiz Gustavo) e Stella - em condições de assumir seu lugar. Lutou muito para conquistar o que tem hoje e não compreende o desinteresse dos filhos. Vive às turras com a sogra, a divertida Vovó Carolina (Henriqueta Brieba), que passa o dia inteiro andando pela casa, vigiando e assustando a todos em seus momentos de lucidez.\nRodrigo é noivo da arrivista Paula (Vera Gimenez) que, na verdade, é apaixonada por seu irmão, Ricardo, um playboy, de jeito iresponsável, que vive brigando com o pai por causa de dinheiro e adora frequentar boates, clubes e praias. Nice descobre que os dois têm um caso e consegue fazer com que Rodrigo termine a relação com a noiva e rompa com o irmão. Revoltado com a hipocrisia do universo social em que vive e determinado a desafiar sua família, Rodrigo passa a sair com Nice, levando-a aos locais badalados da alta sociedade.\nDepois de ser desmascarado e romper com o irmão, Ricardo decide assumir seu relacionamento com Paula, muito mais ambiciosa que ele. A grã-fina de Ipanema, Paula é super mimada e se considera a mais esperta de todas. É filha do casal Rui (Jaime Barcelos) e Odete (Rosita Thomaz Lopes), interessados no casamento rentável dela com um dos Medeiros. É um casal oportunista, interesseiro e mesquinho que não poupa ninguém em seus ácidos comentários.\nNeste momento da história aparece Léa (Renée Vielmond), namorada de infância de Rodrigo que ainda é apaixonada por ele mas desistiu de conquistá-lo por ele estar envolvido com Paula. É filha de Teófilo (Sérgio Britto), conhecido como Téo, homem honesto e melhor amigo de Edmundo, e Marilu (Ilka Soares), mulher moderna e arrojada que sempre quis casar Léa com Rodrigo. Ele então estando livre, Léa se reaproxima e os dois começam a sair, o que pr..." } );
novelas.push( { "id":  95, "titulo": "BAILA COMIGO", 					"autorOriginal": null, "autorAtual": null, "dadosVersoes": [], "dadosPersonagens": [], "sinopse": null } );
novelas.push( { "id":  96, "titulo": "BRILHANTE", 						"autorOriginal": null, "autorAtual": null, "dadosVersoes": [], "dadosPersonagens": [], "sinopse": null } );
novelas.push( { "id":  83, "titulo": "CAVALO DE AÇO", 					"autorOriginal": null, "autorAtual": null, "dadosVersoes": [], "dadosPersonagens": [], "sinopse": null } );
novelas.push( { "id":  94, "titulo": "CORAÇÃO ALADO", 					"autorOriginal": null, "autorAtual": null, "dadosVersoes": [], "dadosPersonagens": [], "sinopse": null } );
novelas.push( { "id":  91, "titulo": "DANCIN' DAYS", 					"autorOriginal": null, "autorAtual": null, "dadosVersoes": [], "dadosPersonagens": [], "sinopse": null } );
novelas.push( { "id":  88, "titulo": "DUAS VIDAS", 						"autorOriginal": null, "autorAtual": null, "dadosVersoes": [], "dadosPersonagens": [], "sinopse": null } );
novelas.push( { "id":  46, "titulo": "ELAS POR ELAS", 					"autorOriginal": null, "autorAtual": null, "dadosVersoes": [], "dadosPersonagens": [], "sinopse": null } );
novelas.push( { "id":  73, "titulo": "ÉRAMOS SEIS", 					"autorOriginal": null, "autorAtual": [], "dadosVersoes": [], "dadosPersonagens": [], "sinopse": null } );
novelas.push( { "id":  89, "titulo": "ESPELHO MÁGICO", 					"autorOriginal": null, "autorAtual": null, "dadosVersoes": [], "dadosPersonagens": [], "sinopse": null } );
novelas.push( { "id":  85, "titulo": "FOGO SOBRE TERRA", 				"autorOriginal": null, "autorAtual": null, "dadosVersoes": [], "dadosPersonagens": [], "sinopse": null } );
novelas.push( { "id":  72, "titulo": "GABRIELA", 						"autorOriginal": null, "autorAtual": null, "dadosVersoes": [], "dadosPersonagens": [], "sinopse": null } );
novelas.push( { "id":  49, "titulo": "IRMÃOS CORAGEM", 					"autorOriginal": null, "autorAtual": null, "dadosVersoes": [], "dadosPersonagens": [], "sinopse": null } );
novelas.push( { "id": 113, "titulo": "MARIA, MARIA", 					"autorOriginal": null, "autorAtual": null, "dadosVersoes": [], "dadosPersonagens": [], "sinopse": null } );
novelas.push( { "id": 128, "titulo": "NOVA NOVELA", 					"autorOriginal": null, "autorAtual": null, "dadosVersoes": [], "dadosPersonagens": [], "sinopse": null } );
novelas.push( { "id": 129, "titulo": "NOVA NOVELA II", 					"autorOriginal": null, "autorAtual": null, "dadosVersoes": [], "dadosPersonagens": [], "sinopse": null } );
novelas.push( { "id": 131, "titulo": "NOVA NOVELA IV", 					"autorOriginal": null, "autorAtual": null, "dadosVersoes": [], "dadosPersonagens": [], "sinopse": null } );
novelas.push( { "id": 132, "titulo": "NOVA NOVELA V", 					"autorOriginal": null, "autorAtual": null, "dadosVersoes": null, "dadosPersonagens": [], "sinopse": null } );
novelas.push( { "id":  90, "titulo": "O ASTRO", 						"autorOriginal": null, "autorAtual": null, "dadosVersoes": [], "dadosPersonagens": [], "sinopse": null } );
novelas.push( { "id":  92, "titulo": "PAI HERÓI", 						"autorOriginal": null, "autorAtual": null, "dadosVersoes": [], "dadosPersonagens": [], "sinopse": null } );
novelas.push( { "id":  76, "titulo": "PASSO DOS VENTOS", 				"autorOriginal": null, "autorAtual": null, "dadosVersoes": [], "dadosPersonagens": [], "sinopse": null } );
novelas.push( { "id":  47, "titulo": "PECADO CAPITAL", 					"autorOriginal": null, "autorAtual": null, "dadosVersoes": [], "dadosPersonagens": [], "sinopse": null } );
novelas.push( { "id":  75, "titulo": "ROSA REBELDE", 					"autorOriginal": null, "autorAtual": null, "dadosVersoes": [], "dadosPersonagens": [], "sinopse": null } );
novelas.push( { "id":  77, "titulo": "SANGUE E AREIA", 					"autorOriginal": null, "autorAtual": null, "dadosVersoes": [], "dadosPersonagens": [], "sinopse": null } );
novelas.push( { "id":  50, "titulo": "SELVA DE PEDRA", 					"autorOriginal": null, "autorAtual": null, "dadosVersoes": [], "dadosPersonagens": [], "sinopse": null } );
novelas.push( { "id":  97, "titulo": "TESTE DE HOJE", 					"autorOriginal": null, "autorAtual": null, "dadosVersoes": [], "dadosPersonagens": [], "sinopse": null } );
novelas.push( { "id": 105, "titulo": "TESTE DE HOJE IX", 				"autorOriginal": null, "autorAtual": null, "dadosVersoes": [], "dadosPersonagens": [], "sinopse": null } );
novelas.push( { "id": 106, "titulo": "TESTE DE HOJE X", 				"autorOriginal": null, "autorAtual": null, "dadosVersoes": [], "dadosPersonagens": [], "sinopse": null } );
novelas.push( { "id": 107, "titulo": "TESTE DE HOJE XI", 				"autorOriginal": null, "autorAtual": null, "dadosVersoes": [], "dadosPersonagens": [], "sinopse": null } );
novelas.push( { "id": 108, "titulo": "TESTE DE HOJE XII", 				"autorOriginal": null, "autorAtual": null, "dadosVersoes": [], "dadosPersonagens": [], "sinopse": null } );
novelas.push( { "id": 133, "titulo": "TESTE DE HOJE XIII", 				"autorOriginal": null, "autorAtual": null, "dadosVersoes": [], "dadosPersonagens": [], "sinopse": null } );
novelas.push( { "id": 115, "titulo": "TESTE DE HOJE XIX", 				"autorOriginal": null, "autorAtual": null, "dadosVersoes": [], "dadosPersonagens": [], "sinopse": null } );
novelas.push( { "id": 111, "titulo": "TESTE DE HOJE XV", 				"autorOriginal": null, "autorAtual": null, "dadosVersoes": [], "dadosPersonagens": [], "sinopse": null } );
novelas.push( { "id": 112, "titulo": "TESTE DE HOJE XVI", 				"autorOriginal": null, "autorAtual": null, "dadosVersoes": [], "dadosPersonagens": [], "sinopse": null } );
novelas.push( { "id": 116, "titulo": "TESTE DE HOJE XX", 				"autorOriginal": null, "autorAtual": null, "dadosVersoes": [], "dadosPersonagens": [], "sinopse": null } );
novelas.push( { "id": 117, "titulo": "TESTE DE HOJE XXI", 				"autorOriginal": null, "autorAtual": null, "dadosVersoes": [], "dadosPersonagens": [], "sinopse": null } );
novelas.push( { "id": 118, "titulo": "TESTE DE HOJE XXII", 				"autorOriginal": null, "autorAtual": null, "dadosVersoes": [], "dadosPersonagens": [], "sinopse": null } );
novelas.push( { "id": 125, "titulo": "TESTE DE HOJE XXIX", 				"autorOriginal": null, "autorAtual": null, "dadosVersoes": [], "dadosPersonagens": [], "sinopse": null } );
novelas.push( { "id":  74, "titulo": "VÉU DE NOIVA", 					"autorOriginal": null, "autorAtual": null, "dadosVersoes": [], "dadosPersonagens": [], "sinopse": null } );*/

function GETALL()
{
    let resultado = { "dados": [], "mensagem": null };

    jQuery.ajax
    ({
        type: "GET",
        dataType: "json",
        url: URL + "novela",
        async: false,
        success: function(data)
        {
			//debugger;
            data = data.sort((a, b) => a.titulo.localeCompare(b.titulo));
            for (let i = 0; i < data.length; i++)
                resultado.dados.push({ "Id": data[i]._id, "Título": data[i].titulo.toUpperCase(), "ImagemFoto": data[i].imagemFoto });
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
		url: URL + "novela/" + ID,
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

function SAVE(typeAJAX, request)
{
	let response = { "dados": null, "mensagem": null, "status": null };
	//debugger;
	$.ajax
	({
		type: typeAJAX,
		contentType: "application/json",
		url: URL + "novela/" + (typeAJAX == "PATCH" ? request._id : ""),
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

async function DELETE(_id)
{
    const response = await fetch(URL + "novela/" + _id, { method: "DELETE" });
    if (!response.ok)
        throw new Error("Erro HTTP: " + response.status);
    return await response.json();
}