const Ator           = require("../models/Ator");
const MENSAGENS      = require("../constants/messages");
const mongoose       = require("mongoose");
const pessoaService  = require("../services/pessoaService");
const imagemService  = require("../services/imagemService");
const diretoryOption = "ATOR";

async function getAll()
{
    return await Ator.find().populate("pessoa").populate("versoesNovelas");
}

async function get(_id)
{
    let registro = await Ator.findById(_id).populate("pessoa").populate("versoesNovelas");
    if (!registro) { throw new Error(MENSAGENS.COMMON.NOT_FOUND); }
    //registro.pessoa.imagemFoto = imagemService.getDirectory(diretoryOption);
    return registro;
}

async function getImage(_id)
{
    const ator = await Ator.findById(_id).populate("pessoa");

    if (!ator) { throw new Error("Ator não encontrado."); }
    if (!ator.pessoa) { throw new Error("Pessoa associada não encontrada."); }

    const imagemFoto = ator.pessoa.imagemFoto;
    if (!imagemFoto) { throw new Error("Ator não possui fotografia cadastrada."); }

    const path = require("path");

    const caminhoImagem = path.join(
        imagemService.getDirectory(diretoryOption),
        path.basename(imagemFoto)
    );

    return caminhoImagem;
}

async function save(dados)
{
    const session = await mongoose.startSession();
    let resultado, registro, filtroNomeArtistico;

    try
    {
        // Validações
        if (dados.nomeArtistico == "") { throw new Error(MENSAGENS.COMMON.REQUIRED_FIELD("Nome Artístico")); }

        await session.withTransaction(async () =>
        {
            if (!dados._id)
            {
                registro = new Ator();
                filtroNomeArtistico = { nomeArtistico: dados.nomeArtistico };
            }
            else
            {
                registro = await Ator.findById(dados._id).session(session);
                filtroNomeArtistico = { nomeArtistico: dados.nomeArtistico, _id: { $ne: dados._id } };
            }
            
            const nomeArtisticoExistente = await Ator.findOne(filtroNomeArtistico).session(session);
            if (nomeArtisticoExistente != null) { throw new Error(MENSAGENS.ATOR.NOME_ARTISTICO_DUPLICATE); }

            // inclusão/atualização do documento "pessoa"
            let _pessoaService = await pessoaService.save(dados.pessoa, session);
            if (_pessoaService.resultado == null) { throw new Error(_pessoaService.message); }
           
            // inclusão/atualização do documento "ator"
            registro.pessoa         = _pessoaService.resultado._id;
            registro.nomeArtistico  = dados.nomeArtistico;
            registro.versoesNovelas = dados.versoesNovelas;

            await registro.save({ session });

            // A imagem será enviada posteriormente pelo endpoint específico

            resultado = { status: 201, mensagem: MENSAGENS.SUCCESS.SAVED, registro };
        });
    }
    catch (err)
    {
        let [ _status, _message ] = (err.code === 11000) ? [ 409, "Registro duplicado." ]: [ 400, err.message ];
        resultado = { status: _status, mensagem: _message, registro: null };
    }
    finally
    {
        await session.endSession();
    }

    return resultado;
}

async function saveImage(_id, arquivo)
{
    let resultado;
    const ator = await Ator.findById(_id);

    if (!ator) { throw new Error("Ator não encontrado."); }
    const pessoa = await pessoaService.get(ator.pessoa);
    if (!pessoa) { throw new Error("Pessoa associada não encontrada."); }
    const imagemAnterior = pessoa.imagemFoto;

    // Salva o arquivo físico e obtém seu caminho relativo
    const novoCaminho = await imagemService.save(arquivo, diretoryOption);

    try
    {
        // Atualiza o caminho da imagem no documento de pessoa
        pessoa.imagemFoto = novoCaminho;
        await pessoa.save();
        resultado = { status: 200, mensagem: MENSAGENS.SUCCESS.SAVED, registro: pessoa };
    }
    catch (erro)
    {
        // Compensação: remove a imagem nova se o MongoDB falhar
        await imagemService.remove(novoCaminho, diretoryOption).catch(() => {});
        throw erro;
        resultado = { status: 400, mensagem: err.message, registro: null };
    }

    // Remove a imagem anterior somente após persistir a nova
    if (imagemAnterior)
    {
        await imagemService.remove(imagemAnterior, diretoryOption)
                .catch((erro) => { console.error("Falha ao remover imagem anterior: ", erro); });
    }

    return resultado;
}

async function remove(_id)
{
    const session = await mongoose.startSession();
    let ator;
    let _imagemFoto = null;

    try
    {
        await session.withTransaction(async () =>
        {
            ator = await Ator.findById(_id).populate("pessoa").session(session);
            if (!ator) { throw new Error(MENSAGENS.COMMON.NOT_FOUND); }

            // Guardar o caminho antes de excluir documento de pessoa
            _imagemFoto = ator.pessoa.imagemFoto;

            // Excluindo documento de pessoa associada ao de ator
            const resultadoPessoa = await pessoaService.remove(ator.pessoa._id, session);

            if (!resultadoPessoa.resultado) { throw new Error(resultadoPessoa.message); }

            // Excluindo ator
            await Ator.findByIdAndDelete(_id, { session });
        });

        // A transação já foi confirmada
        await imagemService.remove(_imagemFoto, diretoryOption);

        return { status: 200, message: MENSAGENS.SUCCESS.DELETED, resultado: ator };
    }
    finally
    {
        await session.endSession();
    }
}

module.exports = { getAll, get, getImage, save, saveImage, remove };

/*async function save(dados)
{
    const session = await mongoose.startSession();
    let resultado, registro, filtroDRT, filtroNomeArtistico;

    try
    {
        // Validações
        if (dados.DRT == "") { throw new Error(MENSAGENS.COMMON.REQUIRED_FIELD("DRT")); }
        if (dados.nomeArtistico == "") { throw new Error(MENSAGENS.COMMON.REQUIRED_FIELD("Nome Artístico")); }

        await session.withTransaction(async () =>
        {
            if (!dados._id)
            {
                registro = new Ator();
                filtroDRT = { DRT: dados.DRT };
                filtroNomeArtistico = { nomeArtistico: dados.nomeArtistico };
            }
            else
            {
                registro = await Ator.findById(dados._id).session(session);
                filtroDRT = { DRT: dados.DRT, _id: { $ne: dados._id } };
                filtroNomeArtistico = { nomeArtistico: dados.nomeArtistico, _id: { $ne: dados._id } };
            }
            
            const nomeArtisticoExistente = await Ator.findOne(filtroNomeArtistico).session(session);
            if (nomeArtisticoExistente != null) { throw new Error(MENSAGENS.ATOR.NOME_ARTISTICO_DUPLICATE); }

            const DRTExistente = await Ator.findOne(filtroDRT).session(session);
            if (DRTExistente != null) { throw new Error(MENSAGENS.ATOR.DRT_DUPLICATE); }

            //if (false) { throw new Error(MENSAGENS.COMMON.DRT_INVALID); }

            // inclusão/atualização do documento "pessoa"
            const _pessoaService = await pessoaService.save(dados.pessoa, session);
            if (_pessoaService.resultado == null) { throw new Error(_pessoaService.message); }
           
            // inclusão/atualização do documento "ator"
            registro.pessoa         = _pessoaService.resultado._id;
            registro.DRT            = dados.DRT;
            registro.nomeArtistico  = dados.nomeArtistico;
            registro.versoesNovelas = dados.versoesNovelas;
            await registro.save({ session });

            resultado = { status: 201, message: MENSAGENS.SUCCESS.SAVED, resultado: registro };
        });
    }
    catch (err)
    {
        let [ _status, _message ] = (err.code === 11000) ? [ 409, "Registro duplicado." ]: [ 400, err.message ];
        resultado = { status: _status, message: _message, resultado: null };
    }
    finally
    {
        await session.endSession();
    }

    return resultado;
}*/