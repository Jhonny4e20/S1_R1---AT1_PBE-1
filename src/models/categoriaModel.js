import pool from "../config/db.js";

const categoriaModel = {
    criarCategoria : async (descricaoCategoria) => {
        try {
            const [result] = await pool.execute(
                "INSERT INTO categorias (descricaoCategoria) VALUES (?)",
                [descricaoCategoria]
            );
            return result.insertId;
        } catch (error) {
            throw error;
        }
    },

    listarCategorias : async () => {
        try {
            const [rows] = await pool.execute(
                "SELECT * FROM categorias ORDER BY idCategoria DESC"
            );
            return rows;
        } catch (error) {
            throw error;
        }
    }
  }
  
export default categoriaModel;