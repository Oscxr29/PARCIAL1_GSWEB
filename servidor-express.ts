import express, { type Request, type Response, type NextFunction } from "express";
import helmet from "helmet";
import rateLimit from "express-rate-limit";

interface Usuario {
  id: number;
  nombre: string;
  email: string;
}

const app = express();
const PUERTO = 3000;

let usuarios: Usuario[] = [
  { id: 1, nombre: "Ana Martinez", email: "ana@example.com" },
  { id: 2, nombre: "Luis Gomez", email: "luis@example.com" },
  { id: 3, nombre: "Marta Diaz", email: "marta@example.com" },
];
let siguienteId = 4;

app.use(express.json());
app.use(helmet());

const limitador = rateLimit({
  windowMs: 60_000,
  max: 30,
  message: { error: "Demasiadas peticiones, intente mas tarde" },
});
app.use(limitador);

app.get("/api/usuarios", (req: Request, res: Response) => {
  res.json(usuarios);
});

app.get("/api/usuarios/:id", (req: Request<{ id: string }>, res: Response) => {
  const id = parseInt(req.params.id, 10);
  const usuario = usuarios.find((u) => u.id === id);
  if (!usuario) {
    res.status(404).json({ error: "Usuario no encontrado" });
    return;
  }
  res.json(usuario);
});

app.post("/api/usuarios", (req: Request, res: Response) => {
  const { nombre, email } = req.body ?? {};
  if (typeof nombre !== "string" || typeof email !== "string" || !nombre.trim() || !email.trim()) {
    res.status(400).json({ error: "nombre y email son requeridos" });
    return;
  }
  const nuevoUsuario: Usuario = {
    id: siguienteId++,
    nombre: nombre.trim(),
    email: email.trim(),
  };
  usuarios.push(nuevoUsuario);
  res.status(201).json(nuevoUsuario);
});

app.get("/api/health", (req: Request, res: Response) => {
  res.json({ status: "OK", timestamp: new Date().toISOString() });
});

// Middleware de errores — nunca expone el stack trace al cliente
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(err);
  res.status(500).json({ error: "Ocurrio un error interno" });
});

app.listen(PUERTO, () => {
  console.log(`Servidor Express escuchando en http://localhost:${PUERTO}`);
});