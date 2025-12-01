import express from "express";
import dotenv from "dotenv";
import transporteRoute from './src/routes/transportRoutes.js'

const app = express();

app.use(express.json());

dotenv.config();
const serverPort = process.env.PORT || 3001;

app.get('/', (req, res) => {
  res.send("servidor aberto...");
});

app.use('/transporte', transporteRoute);

app.listen(serverPort, () => {
  console.log(` Servidor Biblioteca foi iniciado em: http://localhost:${serverPort}`);
});