import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import pagesRoutes from "./src/routes/pagesRoutes.js";

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.static(path.join(__dirname, "src", "public")));

app.use("/", pagesRoutes);

app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});
