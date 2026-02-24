import produtoModel from "../models/produtoModel.js"

const produtoController = {
    criarProduto: async (req, res) => {
        try {
            const { nomeProduto } = req.body;
            const valorProduto = Number(req.body.valorProduto);
            const idCategoria = Number(req.body.idCategoria);
            const vinculoImagem = req.file ? req.file.filename : null;

            if (!nomeProduto || !valorProduto || !idCategoria) {
                return res.status(400).json({ message: "Dados incompletos ou inválidos" });
            }

            const idProduto = await produtoModel.criarProduto(
                nomeProduto,
                valorProduto,
                idCategoria,
                vinculoImagem
            );

            res.status(201).json({
                message: "Produto criado com sucesso",
                id: idProduto
            });
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: "Erro ao criar produto" });
        }
    },

    listar: async (req, res) => {
        try {
            const listagem = await produtoModel.selectAll()
    
            if(!listagem || listagem.lenght === 0) {
                return res.status(400).json({message: "A tabela não tem registro"})
            }
            res.status(200).json({message:"Dados listados", data: listagem})

        } catch (error) {
            console.error(error);
            res.status(500).json({message:'Ocorreu um erro no servidor', 
            errorMessage: error.message });
        }
    }
}

export default produtoController;