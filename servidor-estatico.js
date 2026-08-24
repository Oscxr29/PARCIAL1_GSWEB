import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PUERTO = 3001;
const rutaIndex = path.join(__dirname, "public", "index.html");
const servidor = http.createServer((req, res) => {
    fs.readFile(rutaIndex, (error, contenido) => {
        if (error) {
            res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
            res.end("Error interno del servidor");
            return;
        }
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
        res.end(contenido);
    });
});
servidor.listen(PUERTO, () => {
    console.log(`Servidor estatico escuchando en http://localhost:${PUERTO}`);
});
