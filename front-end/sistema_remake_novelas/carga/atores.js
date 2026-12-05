var atores = [];
/*atores.push( {"id":  "1", "nomeCompleto": "Sônia Maria Vieira Gonçalves", 		 	"nomeArtistico": "Susana Vieira", 			"dataNascimento": "1942-08-23", "dataFalecimento": null, 		 "cidadeNatal": "SÃO PAULO",			 "uf": "SP", 		"generoId": "1", "etniaId": "2", "faixaEtariaId": "9",  "faixaPesoId": "2", "faixaEstaturaId": "3", "imagemFoto": "SUSANA_VIEIRA.jpg",		 "imagemUpload": null} );
atores.push( {"id":  "2", "nomeCompleto": "Glória Maria Cláudia Pires de Morais", 	"nomeArtistico": "Glória Pires", 			"dataNascimento": "1963-08-23", "dataFalecimento": null, 		 "cidadeNatal": "RIO DE JANEIRO",		 "uf": "RJ", 		"generoId": "1", "etniaId": "2", "faixaEtariaId": "7",  "faixaPesoId": "2", "faixaEstaturaId": "3", "imagemFoto": "GLÓRIA_PIRES.jpg",			 "imagemUpload": null} );
atores.push( {"id":  "3", "nomeCompleto": "José Wilker Almeida", 					"nomeArtistico": "José Wilker", 			"dataNascimento": "1944-08-20", "dataFalecimento": "2014-04-05", "cidadeNatal": "JUAZEIRO DO NORTE",	 "uf": "CE", 		"generoId": "2", "etniaId": "2", "faixaEtariaId": "8",  "faixaPesoId": "2", "faixaEstaturaId": "3", "imagemFoto": "JOSÉ_WILKER.jpg",			 "imagemUpload": null} );
atores.push( {"id":  "4", "nomeCompleto": "Carlos Eduardo Moliterno", 				"nomeArtistico": "Kadu Moliterno", 			"dataNascimento": "1952-06-01", "dataFalecimento": null, 		 "cidadeNatal": "ALTINÓPOLIS",			 "uf": "SP", 		"generoId": "2", "etniaId": "2", "faixaEtariaId": "8",  "faixaPesoId": "2", "faixaEstaturaId": "3", "imagemFoto": "KADU_MOLITERNO.jpg",			 "imagemUpload": null} );
atores.push( {"id":  "6", "nomeCompleto": "Henriqueta Nogues Brieba", 				"nomeArtistico": "Henriqueta Brieba", 		"dataNascimento": "1901-07-31", "dataFalecimento": null, 		 "cidadeNatal": "BARCELONA",			 "uf": "EXTERIOR", 	"generoId": "1", "etniaId": "2", "faixaEtariaId": "11", "faixaPesoId": "2", "faixaEstaturaId": "3", "imagemFoto": "HENRIQUETA_BRIEBA.jpg",		 "imagemUpload": null} );
atores.push( {"id":  "7", "nomeCompleto": "Antônio de Carvalho Barbosa", 			"nomeArtistico": "Tony Ramos", 				"dataNascimento": "1948-08-25", "dataFalecimento": null, 		 "cidadeNatal": "ARAPONGAS",			 "uf": "PR", 		"generoId": "2", "etniaId": "2", "faixaEtariaId": "9",  "faixaPesoId": "2", "faixaEstaturaId": "3", "imagemFoto": "TONY_RAMOS.jpg",				 "imagemUpload": null} );
atores.push( {"id":  "8", "nomeCompleto": "Alessandra Vidal de Negreiros Negrini", 	"nomeArtistico": "Alessandra Negrini", 		"dataNascimento": "1970-09-29", "dataFalecimento": null, 		 "cidadeNatal": "SÃO PAULO",			 "uf": "SP", 		"generoId": "1", "etniaId": "2", "faixaEtariaId": "7",  "faixaPesoId": "2", "faixaEstaturaId": "3", "imagemFoto": "ALESSANDRA_NEGRINI.jpg",		 "imagemUpload": null} );
atores.push( {"id":  "9", "nomeCompleto": "Renée Le Brun de Vielmond", 				"nomeArtistico": "Renée de Vielmond", 		"dataNascimento": "1953-07-14", "dataFalecimento": null, 		 "cidadeNatal": "RIO DE JANEIRO",		 "uf": "RJ", 		"generoId": "1", "etniaId": "2", "faixaEtariaId": "8",  "faixaPesoId": "2", "faixaEstaturaId": "3", "imagemFoto": "RENÉE_DE_VIELMOND.jpg",		 "imagemUpload": null} );
atores.push( {"id": "10", "nomeCompleto": "Luís Gustavo Sánchez Blanco", 			"nomeArtistico": "Luis Gustavo", 			"dataNascimento": "1934-02-02", "dataFalecimento": null, 		 "cidadeNatal": "GOTEMBURGO",			 "uf": "EXTERIOR", 	"generoId": "2", "etniaId": "2", "faixaEtariaId": "10", "faixaPesoId": "2", "faixaEstaturaId": "3", "imagemFoto": "LUIS_GUSTAVO.jpg",			 "imagemUpload": null} );
atores.push( {"id": "11", "nomeCompleto": "Vera Regina Oliveira Gimenez", 			"nomeArtistico": "Vera Gimenez", 			"dataNascimento": "1948-09-14", "dataFalecimento": null, 		 "cidadeNatal": "SÃO PAULO",			 "uf": "SP", 		"generoId": "1", "etniaId": "2", "faixaEtariaId": "9",  "faixaPesoId": "2", "faixaEstaturaId": "3", "imagemFoto": "VERA_GIMENEZ.jpg",			 "imagemUpload": null} );
atores.push( {"id": "12", "nomeCompleto": "Josefa Suárez Rodríguez", 				"nomeArtistico": "Pepita Rodríguez", 		"dataNascimento": "1951-09-11", "dataFalecimento": null, 		 "cidadeNatal": "ADRA",					 "uf": "EXTERIOR", 	"generoId": "1", "etniaId": "2", "faixaEtariaId": "8",  "faixaPesoId": "2", "faixaEstaturaId": "3", "imagemFoto": "PEPITA_RODRÍGUEZ.jpg",		 "imagemUpload": null} );
atores.push( {"id": "13", "nomeCompleto": "Vanda Lacerda", 							"nomeArtistico": "Vanda Lacerda", 			"dataNascimento": "1923-09-10", "dataFalecimento": "2001-07-14", "cidadeNatal": "RIO DE JANEIRO",		 "uf": "RJ", 		"generoId": "1", "etniaId": "2", "faixaEtariaId": "9",  "faixaPesoId": "2", "faixaEstaturaId": "3", "imagemFoto": "VANDA_LACERDA.jpg",			 "imagemUpload": null} );
atores.push( {"id": "14", "nomeCompleto": "Osmar do Amaral Barbosa", 				"nomeArtistico": "Osmar Prado", 			"dataNascimento": "1947-08-18", "dataFalecimento": null, 		 "cidadeNatal": "SÃO PAULO",			 "uf": "SP", 		"generoId": "2", "etniaId": "2", "faixaEtariaId": "9",  "faixaPesoId": "2", "faixaEstaturaId": "3", "imagemFoto": "OSMAR_PRADO.jpg",			 "imagemUpload": null} );
atores.push( {"id": "15", "nomeCompleto": "Débora Susan Sanches Duke", 				"nomeArtistico": "Débora Duarte", 			"dataNascimento": "1950-01-02", "dataFalecimento": null, 		 "cidadeNatal": "SÃO PAULO",			 "uf": "SP", 		"generoId": "1", "etniaId": "2", "faixaEtariaId": "9",  "faixaPesoId": "2", "faixaEstaturaId": "3", "imagemFoto": "DÉBORA_DUARTE.jpg",			 "imagemUpload": null} );
atores.push( {"id": "16", "nomeCompleto": "Clarisse Mattos Abujamra", 				"nomeArtistico": "Clarisse Abujamra", 		"dataNascimento": "1948-04-03", "dataFalecimento": null, 		 "cidadeNatal": "SÃO PAULO",			 "uf": "SP", 		"generoId": "1", "etniaId": "2", "faixaEtariaId": "9",  "faixaPesoId": "2", "faixaEstaturaId": "3", "imagemFoto": null,							 "imagemUpload": null} );
atores.push( {"id": "17", "nomeCompleto": "Heloísa Helena Raso", 					"nomeArtistico": "Heloísa Raso", 			"dataNascimento": "1955-06-02", "dataFalecimento": null, 		 "cidadeNatal": "RIO DE JANEIRO",		 "uf": "RJ", 		"generoId": "1", "etniaId": "2", "faixaEtariaId": "8",  "faixaPesoId": "2", "faixaEstaturaId": "3", "imagemFoto": "HELOÍSA_RASO.jpg",			 "imagemUpload": null} );
atores.push( {"id": "18", "nomeCompleto": "Fausto Rocha Jr.", 						"nomeArtistico": "Fausto Rocha Jr.", 		"dataNascimento": "1943-05-19", "dataFalecimento": "2001-01-27", "cidadeNatal": "JOINVILLE",			 "uf": "SC", 		"generoId": "2", "etniaId": "2", "faixaEtariaId": "7",  "faixaPesoId": "2", "faixaEstaturaId": "3", "imagemFoto": "FAUSTO_ROCHA_JR..jpg",		 "imagemUpload": null} );
atores.push( {"id": "19", "nomeCompleto": "Maria Lopes Gonçalves", 					"nomeArtistico": "Selma Lopes", 			"dataNascimento": "1928-09-10", "dataFalecimento": null, 		 "cidadeNatal": "IGUAPE",				 "uf": "SP", 		"generoId": "1", "etniaId": "2", "faixaEtariaId": "11", "faixaPesoId": "2", "faixaEstaturaId": "3", "imagemFoto": "SELMA_LOPES.jpg",			 "imagemUpload": null} );
atores.push( {"id": "20", "nomeCompleto": "Lídia Vani", 							"nomeArtistico": "Lídia Vani", 				"dataNascimento": "1920-10-02", "dataFalecimento": null, 		 "cidadeNatal": "RIO DE JANEIRO",		 "uf": "RJ", 		"generoId": "1", "etniaId": "2", "faixaEtariaId": "9",  "faixaPesoId": "2", "faixaEstaturaId": "3", "imagemFoto": "LÍDIA_VANI.jpg",				 "imagemUpload": null} );
atores.push( {"id": "21", "nomeCompleto": "Gilda Sarmento", 						"nomeArtistico": "Gilda Sarmento", 			"dataNascimento": "1928-05-02", "dataFalecimento": null, 		 "cidadeNatal": "RIO DE JANEIRO",		 "uf": "RJ", 		"generoId": "1", "etniaId": "2", "faixaEtariaId": "11", "faixaPesoId": "2", "faixaEstaturaId": "3", "imagemFoto": "GILDA_SARMENTO.jpg",			 "imagemUpload": null} );
atores.push( {"id": "22", "nomeCompleto": "Ivan Setta", 							"nomeArtistico": "Ivan Setta", 				"dataNascimento": "1946-02-01", "dataFalecimento": null, 		 "cidadeNatal": "RIO DE JANEIRO",		 "uf": "RJ", 		"generoId": "2", "etniaId": "2", "faixaEtariaId": "9",  "faixaPesoId": "2", "faixaEstaturaId": "3", "imagemFoto": "IVAN_SETTA.jpg",				 "imagemUpload": null} );
atores.push( {"id": "23", "nomeCompleto": "Zanoni Ferrite", 						"nomeArtistico": "Zanoni Ferrite", 			"dataNascimento": "1946-03-01", "dataFalecimento": "1978-07-25", "cidadeNatal": "SÃO PAULO",			 "uf": "SP", 		"generoId": "2", "etniaId": "2", "faixaEtariaId": "4",  "faixaPesoId": "2", "faixaEstaturaId": "3", "imagemFoto": "ZANONI_FERRITE.jpg",			 "imagemUpload": null} );
atores.push( {"id": "24", "nomeCompleto": "Neila Tavares", 							"nomeArtistico": "Neila Tavares", 			"dataNascimento": "1948-09-18", "dataFalecimento": null, 		 "cidadeNatal": "NITERÓI",				 "uf": "RJ", 		"generoId": "1", "etniaId": "2", "faixaEtariaId": "9",  "faixaPesoId": "2", "faixaEstaturaId": "3", "imagemFoto": "NEILA_TAVARES.jpg",			 "imagemUpload": null} );
atores.push( {"id": "25", "nomeCompleto": "Mário Gomes", 							"nomeArtistico": "Mário Gomes", 			"dataNascimento": "1952-12-11", "dataFalecimento": null, 		 "cidadeNatal": "RIO DE JANEIRO",		 "uf": "RJ", 		"generoId": "2", "etniaId": "2", "faixaEtariaId": "8",  "faixaPesoId": "2", "faixaEstaturaId": "3", "imagemFoto": "MÁRIO_GOMES.jpg",			 "imagemUpload": null} );
atores.push( {"id": "26", "nomeCompleto": "Kátia Rebibout D'Angelo", 				"nomeArtistico": "Kátia D'Angelo", 			"dataNascimento": "1951-12-12", "dataFalecimento": null, 		 "cidadeNatal": "RIO DE JANEIRO",		 "uf": "RJ", 		"generoId": "1", "etniaId": "2", "faixaEtariaId": "8",  "faixaPesoId": "2", "faixaEstaturaId": "3", "imagemFoto": "KÁTIA_DANGELO.jpg",			 "imagemUpload": null} );
atores.push( {"id": "27", "nomeCompleto": "Reinaldo Gonzaga", 						"nomeArtistico": "Reinaldo Gonzaga", 		"dataNascimento": "1948-12-07", "dataFalecimento": null, 		 "cidadeNatal": "SÃO PAULO",			 "uf": "SP", 		"generoId": "2", "etniaId": "2", "faixaEtariaId": "9",  "faixaPesoId": "2", "faixaEstaturaId": "3", "imagemFoto": "REINALDO_GONZAGA.jpg",		 "imagemUpload": null} );
atores.push( {"id": "28", "nomeCompleto": "Sérgio Pedro Corrêa de Britto", 			"nomeArtistico": "Sérgio Britto", 			"dataNascimento": "1923-06-29", "dataFalecimento": null, 		 "cidadeNatal": "RIO DE JANEIRO",		 "uf": "RJ", 		"generoId": "2", "etniaId": "2", "faixaEtariaId": "11", "faixaPesoId": "2", "faixaEstaturaId": "3", "imagemFoto": "SÉRGIO_BRITTO.jpg",			 "imagemUpload": null} );
atores.push( {"id": "29", "nomeCompleto": "Ilka Hack Soares", 						"nomeArtistico": "Ilka Soares", 			"dataNascimento": "1932-06-21", "dataFalecimento": null, 		 "cidadeNatal": "RIO DE JANEIRO",		 "uf": "RJ", 		"generoId": "1", "etniaId": "2", "faixaEtariaId": "10", "faixaPesoId": "2", "faixaEstaturaId": "3", "imagemFoto": "ILKA_SOARES.jpg",			 "imagemUpload": null} );
atores.push( {"id": "30", "nomeCompleto": "Átila Iório", 							"nomeArtistico": "Átila Iório", 			"dataNascimento": "1921-04-01", "dataFalecimento": "2002-12-10", "cidadeNatal": "RIO DE JANEIRO",		 "uf": "RJ", 		"generoId": "2", "etniaId": "2", "faixaEtariaId": "10", "faixaPesoId": "2", "faixaEstaturaId": "3", "imagemFoto": null,							 "imagemUpload": null} );
atores.push( {"id": "31", "nomeCompleto": "Rosa de Carvalho e Silva", 				"nomeArtistico": "Rosita Thomaz Lopes", 	"dataNascimento": "1920-06-01", "dataFalecimento": null, 		 "cidadeNatal": "RIO DE JANEIRO", 		 "uf": "RJ", 		"generoId": "1", "etniaId": "2", "faixaEtariaId": "11", "faixaPesoId": "2", "faixaEstaturaId": "3", "imagemFoto": "ROSITA_THOMAZ_LOPES.jpg",	 "imagemUpload": null} );
atores.push( {"id": "33", "nomeCompleto": "Hemílcio Fróes", 						"nomeArtistico": "Hemílcio Fróes", 			"dataNascimento": "1920-07-10", "dataFalecimento": null, 		 "cidadeNatal": "CAMPOS DOS GOYTACAZES", "uf": "RJ", 		"generoId": "2", "etniaId": "2", "faixaEtariaId": "10", "faixaPesoId": "2", "faixaEstaturaId": "3", "imagemFoto": "HEMÍLCIO_FRÓES.jpg",			 "imagemUpload": null} );
atores.push( {"id": "34", "nomeCompleto": "José Lewgoy", 							"nomeArtistico": "José Lewgoy", 			"dataNascimento": "1920-11-16", "dataFalecimento": "2003-02-10", "cidadeNatal": "VERANÓPOLIS", 			 "uf": "RS", 		"generoId": "2", "etniaId": "2", "faixaEtariaId": "10", "faixaPesoId": "2", "faixaEstaturaId": "3", "imagemFoto": "JOSÉ_LEWGOY.jpg",			 "imagemUpload": null} );
atores.push( {"id": "35", "nomeCompleto": "Suzana Pires de Carvalho", 				"nomeArtistico": "Suzana Pires", 			"dataNascimento": "1976-06-13", "dataFalecimento": null, 		 "cidadeNatal": "RIO DE JANEIRO", 		 "uf": "RJ", 		"generoId": "1", "etniaId": "2", "faixaEtariaId": "6",  "faixaPesoId": "2", "faixaEstaturaId": "3", "imagemFoto": "SUZANA_PIRES.jpg",			 "imagemUpload": null} );
atores.push( {"id": "36", "nomeCompleto": "Teste", 									"nomeArtistico": "Teste", 					"dataNascimento": "1977-09-22", "dataFalecimento": null, 		 "cidadeNatal": "RIO DE JANEIRO", 		 "uf": "RJ", 		"generoId": "1", "etniaId": "1", "faixaEtariaId": "6",  "faixaPesoId": "1", "faixaEstaturaId": "1", "imagemFoto": null,							 "imagemUpload": null} );
atores.push( {"id": "37", "nomeCompleto": "Regina Blois Duarte", 					"nomeArtistico": "Regina Duarte", 			"dataNascimento": "1947-02-05", "dataFalecimento": null, 		 "cidadeNatal": "FRANCA", 				 "uf": "SP", 		"generoId": "1", "etniaId": "2", "faixaEtariaId": "9",  "faixaPesoId": "2", "faixaEstaturaId": "3", "imagemFoto": "REGINA_DUARTE.jpg",			 "imagemUpload": null} );
atores.push( {"id": "38", "nomeCompleto": "Gabriela Duarte Franco", 				"nomeArtistico": "Gabriela Duarte", 		"dataNascimento": "1974-04-15", "dataFalecimento": null, 		 "cidadeNatal": "CAMPINAS", 			 "uf": "SP", 		"generoId": "1", "etniaId": "2", "faixaEtariaId": "6",  "faixaPesoId": "2", "faixaEstaturaId": "3", "imagemFoto": "GABRIELA_DUARTE.jpg",		 "imagemUpload": null} );
atores.push( {"id": "39", "nomeCompleto": "Jaime Barcelos", 						"nomeArtistico": "Jaime Barcelos", 			"dataNascimento": "1930-03-30", "dataFalecimento": "1980-12-24", "cidadeNatal": "RIO DE JANEIRO", 		 "uf": "RJ", 		"generoId": "2", "etniaId": "2", "faixaEtariaId": "6",  "faixaPesoId": "2", "faixaEstaturaId": "3", "imagemFoto": "JAIME_BARCELOS.jpg",			 "imagemUpload": null} );
atores.push( {"id": "63", "nomeCompleto": "Eva Wilma Buckup", 						"nomeArtistico": "Eva Wilma", 				"dataNascimento": "1933-12-14", "dataFalecimento": "2021-05-15", "cidadeNatal": "SÃO PAULO", 			 "uf": "SP",		"generoId": "1", "etniaId": "2", "faixaEtariaId": "10", "faixaPesoId": "2", "faixaEstaturaId": "3", "imagemFoto": "EVA_WILMA.jpg",				 "imagemUpload": null} );
atores.push( {"id": "64", "nomeCompleto": "Cássio Lacerda Rosa de Matos", 			"nomeArtistico": "Cássio Matos", 			"dataNascimento": "1978-08-19", "dataFalecimento": null, 		 "cidadeNatal": "RIO DE JANEIRO", 		 "uf": "RJ", 		"generoId": "2", "etniaId": "4", "faixaEtariaId": "6",  "faixaPesoId": "2", "faixaEstaturaId": "3", "imagemFoto": null,							 "imagemUpload": null} );
atores.push( {"id": "65", "nomeCompleto": "Indefinido", 							"nomeArtistico": "Indefinido", 				"dataNascimento": "1921-05-13", "dataFalecimento": null, 		 "cidadeNatal": "RIO DE JANEIRO", 		 "uf": "RJ", 		"generoId": "3", "etniaId": "4", "faixaEtariaId": "11", "faixaPesoId": "2", "faixaEstaturaId": "3", "imagemFoto": null,							 "imagemUpload": null} );
atores.push( {"id": "66", "nomeCompleto": "Taís Bianca Gama de Araújo Ramos", 		"nomeArtistico": "Taís Araújo", 			"dataNascimento": "1978-11-25", "dataFalecimento": null, 		 "cidadeNatal": "RIO DE JANEIRO", 		 "uf": "RJ", 		"generoId": "1", "etniaId": "4", "faixaEtariaId": "6",  "faixaPesoId": "2", "faixaEstaturaId": "3", "imagemFoto": "TAÍS_ARAÚJO.jpg",			 "imagemUpload": null} );
atores.push( {"id": "67", "nomeCompleto": "Camila Pitanga Manhães Sampaio", 		"nomeArtistico": "Camila Pitanga", 			"dataNascimento": "1977-06-14", "dataFalecimento": null, 		 "cidadeNatal": "RIO DE JANEIRO", 		 "uf": "RJ", 		"generoId": "1", "etniaId": "4", "faixaEtariaId": "6",  "faixaPesoId": "2", "faixaEstaturaId": "3", "imagemFoto": "CAMILA_PITANGA.jpg",			 "imagemUpload": null} );
atores.push( {"id": "68", "nomeCompleto": "Luís Lázaro Sacramento de Araújo Ramos", "nomeArtistico": "Lázaro Ramos", 			"dataNascimento": "1978-11-01", "dataFalecimento": null, 		 "cidadeNatal": "SALVADOR", 			 "uf": "BA", 		"generoId": "2", "etniaId": "4", "faixaEtariaId": "6",  "faixaPesoId": "2", "faixaEstaturaId": "3", "imagemFoto": "LÁZARO_RAMOS.jpg",			 "imagemUpload": null} );
atores.push( {"id": "69", "nomeCompleto": "Leonardo Silva Brício", 					"nomeArtistico": "Leonardo Brício", 		"dataNascimento": "1963-07-07", "dataFalecimento": null, 		 "cidadeNatal": "RIO DE JANEIRO", 		 "uf": "RJ", 		"generoId": "2", "etniaId": "2", "faixaEtariaId": "7",  "faixaPesoId": "2", "faixaEstaturaId": "3", "imagemFoto": "LEONARDO_BRÍCIO.jpg", 		 "imagemUpload": null} );
atores.push( {"id": "70", "nomeCompleto": "Cláudio Luís Murgel Corrêa e Castro", 	"nomeArtistico": "Cláudio Corrêa e Castro", "dataNascimento": "1928-02-27", "dataFalecimento": "2005-08-16", "cidadeNatal": "RIO DE JANEIRO", 		 "uf": "RJ", 		"generoId": "2", "etniaId": "2", "faixaEtariaId": "9",  "faixaPesoId": "2", "faixaEstaturaId": "3", "imagemFoto": "CLÁUDIO_CORRÊA_E_CASTRO.jpg", "imagemUpload": null} );
atores.push( {"id": "71", "nomeCompleto": "Luciano Lebelson Szafir", 				"nomeArtistico": "Luciano Szafir", 			"dataNascimento": "1968-12-31", "dataFalecimento": null, 		 "cidadeNatal": "SÃO PAULO", 			 "uf": "SP", 		"generoId": "2", "etniaId": "2", "faixaEtariaId": "7",  "faixaPesoId": "2", "faixaEstaturaId": "3", "imagemFoto": "LUCIANO_SZAFIR.jpg", 		 "imagemUpload": null} );
atores.push( {"id": "72", "nomeCompleto": "Luíza Botelho da Silva", 				"nomeArtistico": "Luiza Brunet", 			"dataNascimento": "1962-05-24", "dataFalecimento": null, 		 "cidadeNatal": "ITAPORÃ", 				 "uf": "MS", 		"generoId": "1", "etniaId": "2", "faixaEtariaId": "7",  "faixaPesoId": "2", "faixaEstaturaId": "3", "imagemFoto": "LUIZA_BRUNET.jpg", 			 "imagemUpload": null} );
atores.push( {"id": "73", "nomeCompleto": "Márcio Garcia Machado", 					"nomeArtistico": "Márcio Garcia", 			"dataNascimento": "1970-04-17", "dataFalecimento": null, 		 "cidadeNatal": "RIO DE JANEIRO", 		 "uf": "RJ", 		"generoId": "2", "etniaId": "2", "faixaEtariaId": "7",  "faixaPesoId": "2", "faixaEstaturaId": "3", "imagemFoto": "MÁRCIO_GARCIA.jpg", 			 "imagemUpload": null} );
atores.push( {"id": "74", "nomeCompleto": "Maria Padilha Gonçalves", 				"nomeArtistico": "Maria Padilha", 			"dataNascimento": "1960-05-08", "dataFalecimento": null, 		 "cidadeNatal": "RIO DE JANEIRO", 		 "uf": "RJ", 		"generoId": "1", "etniaId": "2", "faixaEtariaId": "8",  "faixaPesoId": "2", "faixaEstaturaId": "3", "imagemFoto": "MARIA_PADILHA.jpg", 			 "imagemUpload": null} );
atores.push( {"id": "75", "nomeCompleto": "Mauro Pereira de Mendonça", 				"nomeArtistico": "Mauro Mendonça", 			"dataNascimento": "1931-04-02", "dataFalecimento": null, 		 "cidadeNatal": "UBÁ", 					 "uf": "MG", 		"generoId": "2", "etniaId": "2", "faixaEtariaId": "10", "faixaPesoId": "2", "faixaEstaturaId": "3", "imagemFoto": "MAURO_MENDONÇA.jpg", 		 "imagemUpload": null} );
atores.push( {"id": "76", "nomeCompleto": "Marilda Alves Moreira da Silva", 		"nomeArtistico": "Mila Moreira", 			"dataNascimento": "1946-05-18", "dataFalecimento": "2021-12-06", "cidadeNatal": "SÃO PAULO", 			 "uf": "SP", 		"generoId": "1", "etniaId": "2", "faixaEtariaId": "9",  "faixaPesoId": "2", "faixaEstaturaId": "3", "imagemFoto": "MILA_MOREIRA.jpg", 			 "imagemUpload": null} );
atores.push( {"id": "77", "nomeCompleto": "Regina Maria Dourado", 					"nomeArtistico": "Regina Dourado", 			"dataNascimento": "1952-01-01", "dataFalecimento": "2012-10-27", "cidadeNatal": "SALVADOR", 			 "uf": "BA", 		"generoId": "1", "etniaId": "2", "faixaEtariaId": "7",  "faixaPesoId": "2", "faixaEstaturaId": "3", "imagemFoto": "REGINA_DOURADO.jpg", 	     "imagemUpload": null} );
atores.push( {"id": "78", "nomeCompleto": "Carla Carolina Moreira Diaz", 			"nomeArtistico": "Carla Diaz", 				"dataNascimento": "1990-11-28", "dataFalecimento": null, 		 "cidadeNatal": "SÃO PAULO", 			 "uf": "SP", 		"generoId": "1", "etniaId": "2", "faixaEtariaId": "4",  "faixaPesoId": "2", "faixaEstaturaId": "3", "imagemFoto": "CARLA_DIAZ.jpg", 			 "imagemUpload": null} );
atores.push( {"id": "79", "nomeCompleto": "Samara Felippo Santana", 				"nomeArtistico": "Samara Felippo", 			"dataNascimento": "1978-10-05", "dataFalecimento": null, 		 "cidadeNatal": "RIO DE JANEIRO", 		 "uf": "RJ", 		"generoId": "1", "etniaId": "2", "faixaEtariaId": "6",  "faixaPesoId": "2", "faixaEstaturaId": "3", "imagemFoto": "SAMARA_FELIPPO.jpg", 		 "imagemUpload": null} );
atores.push( {"id": "80", "nomeCompleto": "Bruna Linzmeyer", 						"nomeArtistico": "Bruna Linzmeyer", 		"dataNascimento": "1992-11-11", "dataFalecimento": null, 		 "cidadeNatal": "CORUPÁ", 				 "uf": "SC", 		"generoId": "1", "etniaId": "2", "faixaEtariaId": "3",  "faixaPesoId": "2", "faixaEstaturaId": "3", "imagemFoto": "BRUNA_LINZMEYER.jpg", 		 "imagemUpload": null} );
atores.push( {"id": "81", "nomeCompleto": "Paloma Marcos Sanches Silva", 			"nomeArtistico": "Paloma Duarte", 			"dataNascimento": "1977-05-21", "dataFalecimento": null,		 "cidadeNatal": "SÃO PAULO", 			 "uf": "SP", 		"generoId": "1", "etniaId": "2", "faixaEtariaId": "6",  "faixaPesoId": "2", "faixaEstaturaId": "3", "imagemFoto": "PALOMA_DUARTE.jpg", 			 "imagemUpload": null} );
atores.push( {"id": "82", "nomeCompleto": "Jéssica Ellen Dias da Costa", 			"nomeArtistico": "Jéssica Ellen", 			"dataNascimento": "1992-06-16", "dataFalecimento": null, 		 "cidadeNatal": "RIO DE JANEIRO", 		 "uf": "RJ", 		"generoId": "1", "etniaId": "4", "faixaEtariaId": "3",  "faixaPesoId": "2", "faixaEstaturaId": "3", "imagemFoto": "JÉSSICA_ELLEN.jpg", 			 "imagemUpload": null} );
atores.push( {"id": "83", "nomeCompleto": "Rodrigo Alcazar Faro", 					"nomeArtistico": "Rodrigo Faro", 			"dataNascimento": "1973-10-20", "dataFalecimento": null, 		 "cidadeNatal": "SÃO PAULO", 			 "uf": "SP", 		"generoId": "2", "etniaId": "2", "faixaEtariaId": "6",  "faixaPesoId": "2", "faixaEstaturaId": "3", "imagemFoto": "RODRIGO_FARO.jpg", 			 "imagemUpload": null} );
atores.push( {"id": "84", "nomeCompleto": "Sheron Mancilha Menezes", 				"nomeArtistico": "Sheron Menezes", 			"dataNascimento": "1983-11-26", "dataFalecimento": null,		 "cidadeNatal": "PORTO ALEGRE", 		 "uf": "RS", 		"generoId": "1", "etniaId": "4", "faixaEtariaId": "4",  "faixaPesoId": "2", "faixaEstaturaId": "3", "imagemFoto": "SHERON_MENEZES.jpg", 		 "imagemUpload": null} );
atores.push( {"id": "85", "nomeCompleto": "Elizabeth Miessa", 						"nomeArtistico": "Beth Goulart", 			"dataNascimento": "1961-01-25", "dataFalecimento": null, 		 "cidadeNatal": "RIO DE JANEIRO", 		 "uf": "RJ", 		"generoId": "1", "etniaId": "2", "faixaEtariaId": "7",  "faixaPesoId": "2", "faixaEstaturaId": "3", "imagemFoto": "BETH_GOULART.jpg", 			 "imagemUpload": null} );*/

function GETALL()
{
    let resultado = { "dados": [], "mensagem": null };

    jQuery.ajax
    ({
        type: "GET",
        dataType: "json",
        url: URL + "ator",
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
		url: URL + "ator/" + ID,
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
		url: URL + "ator/" + (typeAJAX == "PATCH" ? request._id : ""),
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
            url: URL + "ator/" + _id + "/imagem",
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
    const response = await fetch(URL + "ator/" + _id, { method: "DELETE" });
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
	return "ATOR " + geraNumeroRomano(numero) + " - " + numero.toString();
}