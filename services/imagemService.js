const fs     = require("fs/promises");
const path   = require("path");
const crypto = require("crypto");

const DIRETORIOS =
{
    AUTOR: path.resolve(__dirname, "../uploads/autores"),
    ATOR:  path.resolve(__dirname, "../uploads/atores")
};

const CAMINHOS_RELATIVOS =
{
    AUTOR: "uploads/autores",
    ATOR:  "uploads/atores"
};

function getDirectory(tipo)
{
    const diretorio = DIRETORIOS[tipo];
    if (!diretorio) { throw new Error("Tipo de imagem inválido."); }
    return diretorio;
}

async function save(arquivo, tipo)
{
    if (!arquivo || !arquivo.path || !arquivo.originalname) { throw new Error("Arquivo de imagem inválido."); }

    const diretorio = getDirectory(tipo);

    await fs.mkdir(diretorio, { recursive: true });

    const extensao    = path.extname(arquivo.originalname).toLowerCase();
    const nomeArquivo = crypto.randomUUID() + extensao;
    const destino     = path.join(diretorio, nomeArquivo);

    await fs.rename(arquivo.path, destino);

    return path.join(CAMINHOS_RELATIVOS[tipo], nomeArquivo).replace(/\\/g, "/");
}

async function remove(caminhoImagem, tipo)
{
    if (!caminhoImagem) { return false; }

    const diretorio = getDirectory(tipo);
    const arquivo   = path.join(diretorio, path.basename(caminhoImagem));
    await fs.unlink(arquivo).catch((erro) => { if (erro.code !== "ENOENT") { throw erro; } });

    return true;
}

module.exports = { getDirectory, save, remove };