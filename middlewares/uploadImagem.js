const multer = require("multer");
const path   = require("path");
const crypto = require("crypto");
const fs     = require("fs");

const DIRETORIO = path.resolve(__dirname, "../uploads/autores");

// Cria o diretório caso não exista.
fs.mkdirSync(DIRETORIO, { recursive: true });

const EXTENSOES = 
{
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".png": "image/png",
    ".webp": "image/webp"
};

const storage = multer.diskStorage
({
    destination: (req, file, callback) => { callback(null, DIRETORIO); },

    filename: (req, file, callback) => 
    {
        const extensao = path.extname(file.originalname).toLowerCase();
        const nome = crypto.randomUUID() + extensao;
        callback(null, nome);
    }
});

function validarImagem(req, file, callback)
{
    const extensao = path.extname(file.originalname).toLowerCase();
    const mimeEsperado = EXTENSOES[extensao];

    if (!mimeEsperado) { return callback(new Error("Extensão de imagem não permitida.")); }

    if (file.mimetype !== mimeEsperado) { return callback(new Error("MIME type incompatível com a extensão.")); }

    callback(null, true);
}

const upload = multer({ storage, fileFilter: validarImagem, limits: { fileSize: 5 * 1024 * 1024, files: 1 } });

module.exports = upload;