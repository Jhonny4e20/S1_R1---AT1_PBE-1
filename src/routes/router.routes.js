import express from "express";
import categoriaRoutes from "./categoria.routes.js";
import produtoRoutes from "./produto.routes.js";


const router = express.Router();

// Rotas de Produto
router.use("/produtos", produtoRoutes);

// Rotas de Categoria
router.use("/categorias", categoriaRoutes);

export default router;