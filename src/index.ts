import "reflect-metadata";
import express from "express";
import path from "path";
import router from "./routes/index";
import { errorHandlerMiddleware } from "./middleware/errorHandlerMiddleware";

const app = express();
const port = Number(process.env.PORT) || 3001;

app.use(express.json());
// Servir arquivos estáticos de conteúdo
app.use("/content", express.static(path.join(process.cwd(), "content")));
app.use(router);
app.use(errorHandlerMiddleware);

app.use((req, res) => {
  res.status(404).json({
    status: 404,
    error: "Not Found",
    message: "A rota que você tentou acessar não existe.",
  });
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
