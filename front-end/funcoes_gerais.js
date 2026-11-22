<!--
function textCounter(campo, maxlimit) 
{
  	if (campo.value.length > maxlimit)
  	{
    	campo.value = campo.value.substring(0, maxlimit);
    	alert("Este campo so pode ter, no maximo, " + maxlimit + " caracteres");
		campo.focus();
    	return false;
  	}
}

function checaCaracteresEspeciais(valor)
{
	var sinal = false;
	for (i = 0; i < valor.length;i++)
	{
		switch(valor.substring(i,i+1))
		{
			case "!":
			case "#": 
			case "$": 
			case "%": 
			case "&": 
			case "(": 
			case ")": 
			case "*": 
			case "+": 
			case ",":
			case ".": 
			case "/":
			case ":": 
			case ";": 
			case "<": 
			case "=": 
			case ">": 
			case "?": 
			case "@": 
			case "[": 
			case "]": 
			case "{": 
			case "|": 
			case "}": sinal = true;
					  break;
		}
	}
	return sinal;
}
-->