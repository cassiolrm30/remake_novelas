const express       = require("express");
const pessoaService = require("../services/pessoaService");
const router        = express.Router();
const upload        = require("../middlewares/uploadImagem");

// GET/enums
router.get("/enums", (req, res) => 
{
    try
    {
        res.json(pessoaService.getEnums());
    }
    catch (err)
    {
        res.status(500).json({ message: err.message });
    }
});

// GET
router.get("/", async (req, res) =>
{
    try
    {
        res.json(await pessoaService.getAll());
    }
    catch (err)
    {
        res.status(500).json({ message: err.message });
    }
});

// cpf/:cpf
router.get("/cpf/:cpf", async (req, res) =>
{
    try
    {
        res.json(await pessoaService.getByCPF(req.params.cpf));
    }
    catch (err)
    {
        res.status(err.status || 500).json({ message: err.message });
    }
});

// GET/:id
router.get("/:id", async (req, res) =>
{
    try
    {
        res.json(await pessoaService.get(req.params.id));
    }
    catch (err)
    {
        res.status(500).json({ message: err.message });
    }
});

// POST
router.post("/", async (req, res) =>
{
    try
    {
        res.status(201).json(await pessoaService.save(req.body));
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
        res.status(201).json(await pessoaService.save(req.body));
    }
    catch (err)
    {
        res.status(500).json({ message: err.message });
    }
});

// DELETE/:id
router.delete("/:id", async (req, res) =>
{
    try
    {
        res.json(await pessoaService.remove(req.params.id));
    }
    catch (err)
    {
        res.status(500).json({ message: err.message });
    }
});

router.post("/:id/foto", upload.single("imagem"), async (req, res) =>
{
    try
    {
        if (!req.file) { return res.status(400).json({ mensagem: "Nenhuma imagem enviada." }); }
        const profissional = await pessoaService.saveImage(req.params.id, req.file, 'AUTOR');
        return res.status(200).json({ mensagem: "Fotografia cadastrada.", profissional });
    }
    catch (erro)
    {
        if (req.file)
        {
            // Limpeza em caso de falha
            const fs = require("fs/promises");
            await fs.unlink(req.file.path).catch(() => {});
        }

        return res.status(400).json({ mensagem: erro.message });
    }
});

router.get("/:id/foto", async (req, res) => 
{
    try
    {
        const arquivo = await pessoaService.getImage(req.params.id, 'AUTOR');
        return res.sendFile(arquivo);

    }
    catch (erro)
    {
        return res.status(404).json({ mensagem: erro.message });
    }
});

router.delete("/:id", async (req, res) =>
{
    try
    {
        await pessoaService.removeImage(req.params.id, 'AUTOR');
        return res.status(200).json({ mensagem: "Profissional e fotografia excluídos." });
    }
    catch (erro)
    {
        return res.status(404).json({ mensagem: erro.message });
    }
});

module.exports = router;