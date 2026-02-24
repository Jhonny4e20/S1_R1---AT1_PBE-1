import express from 'express';
import produtoRoutes from '../src/routes/produtoRoutes.js';
import bodyParser from 'body-parser';
import 'dotenv/config';

const app = express();
const PORT = process.env.PORT || 8000;


app.use(bodyParser.text({type:'application/json'}));
app.use('/', produtoRoutes);

app.listen(PORT, ()=>{
    console.log(`Sevidor rodando em http://localhost:${PORT}`);
})