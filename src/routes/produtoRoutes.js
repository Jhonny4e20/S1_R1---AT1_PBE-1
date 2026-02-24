import { Router } from "express";
import produtoController from "../controllers/produtoControllers.js";
const produtoRoutes = Router();

produtoRoutes.post('/produtos', produtoController.criarProduto);
produtoRoutes.post('/produtos', produtoController.listar);

export default produtoRoutes;