import { Router } from "express";
import produtoController from "../controllers/produto.controller.js";
import uploadImage from "../middlewares/uploadImage.middleware.js";

const produtoRoutes = Router();

produtoRoutes.post('/criar', uploadImage, produtoController.criarProduto );
produtoRoutes.put('/atualizar/:id', produtoController.atualizarProduto);
produtoRoutes.get('/listar', produtoController.listarProdutos);
produtoRoutes.delete('/deletar/:id', produtoController.deletarProduto);

export default produtoRoutes;