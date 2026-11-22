const ENUMS     = require("../constants/ENUMS");
const Pessoa    = require("../models/Pessoa");
const MENSAGENS = require("../constants/messages");

async function getAll()
{
    return await Pessoa.find();
}

// Validação do CPF
function validarCPF(cpf)
{
    cpf = String(cpf).replace(/\D/g, "");

    if (cpf.length !== 11) return false;

    // Rejeita CPFs com todos os dígitos iguais
    if (/^(\d)\1{10}$/.test(cpf)) return false;

    let soma = 0;

    // Primeiro dígito verificador
    for (let i = 0; i < 9; i++)
    {
        soma += Number(cpf[i]) * (10 - i);
    }

    let resto = (soma * 10) % 11;
    let digito1 = resto === 10 ? 0 : resto;

    if (digito1 !== Number(cpf[9])) return false;

    soma = 0;

    // Segundo dígito verificador
    for (let i = 0; i < 10; i++)
    {
        soma += Number(cpf[i]) * (11 - i);
    }

    resto = (soma * 10) % 11;
    let digito2 = resto === 10 ? 0 : resto;

    return digito2 === Number(cpf[10]);
}

// Consulta pessoa pelo CPF
async function getByCPF(cpf)
{
    let resultado; let _status = 200;

    //cpf = String(cpf).replace(/\D/g, "");
    /*if (!validarCPF(cpf)) { _status = 400; throw new Error("CPF inválido."); }*/
    const pessoa = await Pessoa.findOne({ CPF: cpf });
    resultado = (!pessoa) ? { status: 404, mensagem: MENSAGENS.COMMON.CPF_NOT_FOUND } : { status: _status, registro: pessoa };
    return resultado;
}

async function get(_id)
{
    const registro = await Pessoa.findById(_id);
    if (!registro) { throw new Error(MENSAGENS.COMMON.NOT_FOUND); }
    return registro;
}

function getEnums()
{
    // no caso de objeto literal, manter a chave de abertura "{" na mesma linha de "return"
    return {
        ESTADO_UF:      ENUMS.ESTADO_UF,
        ETNIA:          ENUMS.ETNIA,
        FAIXA_ESTATURA: ENUMS.FAIXA_ESTATURA,
        FAIXA_ETARIA:   ENUMS.FAIXA_ETARIA,
        FAIXA_PESO:     ENUMS.FAIXA_PESO,
        GENERO:         ENUMS.GENERO,
        PAIS:           ENUMS.PAIS
    };
}

async function save(dados, session = null)
{
    let resultado, registro;

    try
    {
        // Validações
        if (dados.CPF            == "") { throw new Error(MENSAGENS.COMMON.REQUIRED_FIELD("CPF")); }
        if (dados.nomeCompleto   == "") { throw new Error(MENSAGENS.COMMON.REQUIRED_FIELD("Nome Completo")); }
        if (dados.dataNascimento == "") { throw new Error(MENSAGENS.COMMON.REQUIRED_FIELD("Data de Nascimento")); }
        if (dados.cidadeNatal    == "") { throw new Error(MENSAGENS.COMMON.REQUIRED_FIELD("Cidade Natal")); }
        if (dados.UF             == "") { throw new Error(MENSAGENS.COMMON.REQUIRED_FIELD("UF")); }
        if (dados.genero         == "") { throw new Error(MENSAGENS.COMMON.REQUIRED_FIELD("Gênero")); }
        if (dados.etnia          == "") { throw new Error(MENSAGENS.COMMON.REQUIRED_FIELD("Etnia")); }
        if (dados.faixaEtaria    == "") { throw new Error(MENSAGENS.COMMON.REQUIRED_FIELD("Faixa Etária")); }
        if (dados.faixaPeso      == "") { throw new Error(MENSAGENS.COMMON.REQUIRED_FIELD("Faixa de Peso")); }
        if (dados.faixaEstatura  == "") { throw new Error(MENSAGENS.COMMON.REQUIRED_FIELD("Faixa de Estatura")); }
        
        // Validação da unicidade do CPF
        const filtro = { CPF: dados.CPF };
        if (dados._id) { filtro._id = { $ne: dados._id }; }
        if (await Pessoa.findOne(filtro).session(session)) { throw new Error(MENSAGENS.PESSOA.CPF_DUPLICATE); }

        // Validação da faixa etária
        const faixaEtariaReal = await getFaixaEtaria(dados.dataNascimento, dados.dataFalecimento);
        if (dados.faixaEtaria.toUpperCase() != faixaEtariaReal.descricao.toUpperCase()) { throw new Error(MENSAGENS.PESSOA.FAIXA_ETARIA_INVALID); }

        if (!dados._id)
            registro = new Pessoa();
        else
        {
            registro = await Pessoa.findById(dados._id).session(session);
            if (!registro) { throw new Error(MENSAGENS.COMMON.NOT_FOUND); }
        }

        registro.CPF             = dados.CPF;
        registro.nomeCompleto    = dados.nomeCompleto;
        registro.dataNascimento  = dados.dataNascimento;
        registro.dataFalecimento = dados.dataFalecimento;
        registro.cidadeNatal     = dados.cidadeNatal;
        registro.UF              = dados.UF;
        registro.genero          = dados.genero;
        registro.etnia           = dados.etnia;
        registro.faixaEtaria     = dados.faixaEtaria;
        registro.faixaPeso       = dados.faixaPeso;
        registro.faixaEstatura   = dados.faixaEstatura;
        registro.imagemFoto      = (!dados.imagemFoto || dados.imagemFoto == "") ? null : dados.imagemFoto;

        await registro.save({ session });

        resultado = { status: 201, message: MENSAGENS.SUCCESS.SAVED, resultado: registro };
    }
    catch (err)
    {
        resultado = { status: 400, message: err.message, resultado: null };
    }

    return resultado;
}

async function remove(_id, session = null)
{
    let query = Pessoa.findByIdAndDelete(_id);
    if (session) { query = query.session(session); } // verificando antes se "session" existe

    const registro = await query;
    if (!registro) { return { message: MENSAGENS.COMMON.NOT_FOUND, resultado: null }; }

    return { message: MENSAGENS.SUCCESS.DELETED, resultado: registro };
}

async function getFaixaEtaria(dataNascimento, dataFalecimento = null)
{
    const nascimento = new Date(dataNascimento);
    const referencia = dataFalecimento ? new Date(dataFalecimento) : new Date();
    let idade = referencia.getFullYear() - nascimento.getFullYear();
    const mes = referencia.getMonth() - nascimento.getMonth();
    if (mes < 0 || (mes === 0 && referencia.getDate() < nascimento.getDate())) { idade--; }

    const faixaEtaria = Object.values(ENUMS.FAIXA_ETARIA).find(item => idade >= item.min && idade <= item.max);
    return faixaEtaria;
}

async function saveImage(id, arquivo, specialtyOption)
{
    let profissional = null;
    let mensagem     = null;
    let nomeFolder   = null;

    switch (specialtyOption)
    {
        case 'AUTOR': profissional = await Autor.findById(id);
                      mensagem = "Autor não encontrado."; nomeFolder = "autores";
                      break;

        case 'ATOR':  profissional = await Ator.findById(id);
                      mensagem = "Ator não encontrado."; nomeFolder = "atores";
                      break;
    }

    if (!profissional)
    {
        await fs.unlink(arquivo.path).catch(() => {});
        throw new Error(mensagem);
    }

    // Excluir fotografia anterior, se existir
    if (profissional.pessoa.imagemFoto)
    {
        const anterior = path.basename(profissional.pessoa.imagemFoto);
        await fs.unlink(path.join(DIRETORIO, anterior)).catch(() => {});
    }

    profissional.pessoa.imagemFoto = path.join("uploads", nomeFolder, arquivo.filename).replace(/\\/g, "/");
    await profissional.save();

    return profissional;
}

async function getImage(id, specialtyOption)
{
    let profissional = null;
    let mensagem1    = null;
    let mensagem2    = null;

    switch (specialtyOption)
    {
        case 'AUTOR': profissional = await Autor.findById(id);
                      mensagem1 = "Autor não encontrado."; mensagem2 = "Autor não possui fotografia.";
                      break;

        case 'ATOR':  profissional = await Ator.findById(id);
                      mensagem1 = "Ator não encontrado."; mensagem2 = "Autor não possui fotografia.";
                      break;
    }

    if (!profissional) { throw new Error(mensagem1); }
    if (!profissional.pessoa.imagemFoto) { throw new Error(mensagem2); }

    return path.join(DIRETORIO, path.basename(profissional.pessoa.imagemFoto));
}

/*async function removeImage(id, specialtyOption)
{
    let profissional = null;
    let mensagem1    = null;
    let mensagem2    = null;

    switch (specialtyOption)
    {
        case 'AUTOR': profissional = await Autor.findById(id);
                      mensagem1 = "Autor não encontrado."; mensagem2 = "Autor não possui fotografia.";
                      break;

        case 'ATOR':  profissional = await Ator.findById(id);
                      mensagem1 = "Ator não encontrado."; mensagem2 = "Autor não possui fotografia.";
                      break;
    }

    if (!profissional) { throw new Error(mensagem1); }

    // Excluir a fotografia física
    if (profissional.pessoa.imagemFoto)
    {
        const arquivo = path.join(DIRETORIO, path.basename(profissional.pessoa.imagemFoto));
        await fs.unlink(arquivo).catch((erro) => { if (erro.code !== "ENOENT") { throw erro; } });
    }

    // Excluir o documento MongoDB
    await (specialtyOption == 'AUTOR') ? (Autor.findByIdAndDelete(id)) : (Ator.findByIdAndDelete(id));

    return true;
}*/


module.exports = { getAll, get, getByCPF, save, remove, getEnums, saveImage, getImage };