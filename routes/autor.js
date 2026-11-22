const express = require("express");
const service = require("../services/autorService");
const router  = express.Router();
const upload = require("../middlewares/uploadImagem");
const autorService = require("../services/autorService");

/*async function getNextId()
{
     const lastId = await Usuario.findOne().sort({ id: -1 });
     return lastId ? lastId.id + 1 : 1;
}*/

// GET
router.get("/", async (req, res) =>
{
    try
    {
        res.json(await service.getAll());
    }
    catch (err)
    {
        res.status(500).json({ message: err.message });
    }
});

// GET/:id
router.get("/:id", async (req, res) =>
{
    try
    {
        res.json(await service.get(req.params.id));
    }
    catch (err)
    {
        res.status(500).json({ message: err.message });
    }
});

// GET /:id/imagem
router.get("/:id/imagem", async (req, res) =>
{
    try
    {
        const caminhoImagem = await autorService.getImage(req.params.id);

        res.sendFile(caminhoImagem, (erro) =>
        {
            if (erro)
            {
                if (!res.headersSent)
                    res.status(404).json({ mensagem: "Imagem não encontrada." });
            }
        });
    }
    catch (erro)
    {
        res.status(404).json({ mensagem: erro.message });
    }
});

// POST
router.post("/", async (req, res) =>
{
    try
    {
        res.status(201).json(await service.save(req.body));
    }
    catch (err)
    {
        res.status(500).json({ message: err.message });
    }
});

// PATCH
router.patch("/:id", async (req, res) =>
{
    try
    {
        const dados = { ...req.body, _id: req.params.id };
        const resposta = await service.save(dados);
        res.status(resposta.status).json(resposta);
    }
    catch (err)
    {
        res.status(500).json({ message: err.message });
    }
});

router.patch("/:id/imagem", upload.single("imagem"), async (req, res) =>
{
    try
    {
        if (!req.file) { return res.status(400).json({ mensagem: "Nenhuma imagem enviada." }); }
        const resultado = await autorService.saveImage(req.params.id, req.file);
        return res.status(200).json({ mensagem: resultado.mensagem, registro: resultado.registro });
    }
    catch (erro)
    {
        if (req.file)
        {
            const fs = require("fs/promises");
            await fs.unlink(req.file.path).catch(() => {});
        }
        return res.status(400).json({ mensagem: erro.message, registro: null });
    }
});

// DELETE/:id
router.delete('/:id', async (req, res) =>
{
    try
    {
        res.json(await service.remove(req.params.id));
    }
    catch (err)
    {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;