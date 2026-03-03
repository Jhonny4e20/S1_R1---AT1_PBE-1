import pool from "../config/db.js";

const produtoModel = {

    criarProduto: async (nomeProduto, valorProduto, idCategoria, vinculoImagem) => {
        try {
            const [result] = await pool.execute(
                `INSERT INTO produtos 
                (idCategoria, nomeProduto, valorProduto, vinculoImagem) 
                VALUES (?, ?, ?, ?)`,
                [idCategoria, nomeProduto, valorProduto, vinculoImagem]
            );

            return result.insertId;

        } catch (error) {
            throw error;
        }
    },

    listarProdutos: async () => {
        try {
            const [rows] = await pool.execute(
                `SELECT * FROM produtos ORDER BY idProduto DESC`
            );

            return rows;

        } catch (error) {
            throw error;
        }
    },

    buscarPorId: async (idProduto) => {
        try {
            const [rows] = await pool.execute(
                `SELECT 
                    p.*,
                    c.descricaoCategoria
                 FROM produtos p
                 INNER JOIN categorias c
                 ON p.idCategoria = c.idCategoria
                 WHERE p.idProduto = ?`,
                [idProduto]
            );

            return rows[0];

        } catch (error) {
            throw error;
        }
    },

    atualizarProduto: async (idProduto, nomeProduto, valorProduto, idCategoria, vinculoImagem) => {
        try {
            const [result] = await pool.execute(
                `UPDATE produtos 
                 SET nomeProduto = ?, 
                     valorProduto = ?, 
                     idCategoria = ?, 
                     vinculoImagem = ?
                 WHERE idProduto = ?`,
                [nomeProduto, valorProduto, idCategoria, vinculoImagem, idProduto]
            );

            return result.affectedRows;

        } catch (error) {
            throw error;
        }
    },

    deletarProduto: async (idProduto) => {
        try {
            const [result] = await pool.execute(
                "DELETE FROM produtos WHERE idProduto = ?",
                [idProduto]
            );

            return result.affectedRows;

        } catch (error) {
            throw error;
        }
    }

};

export default produtoModel;