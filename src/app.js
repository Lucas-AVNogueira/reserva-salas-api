import express from 'express';
import session from 'express-session';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import yaml from 'js-yaml';
import swaggerUi from 'swagger-ui-express';

import authRoutes from './routes/auth.js';
import salasRoutes from './routes/salas.js';
import reservasRoutes from './routes/reservas.js';

const __dirname = dirname(fileURLToPath(import.meta.url));

const swaggerDocument = yaml.load(
  readFileSync(join(__dirname, '..', 'swagger.yaml'), 'utf-8'),
);

const app = express();

app.use(express.json());
app.use(
  session({
    secret: 'sala-secreta',
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true, maxAge: 8 * 60 * 60 * 1000 },
  }),
);

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use('/auth', authRoutes);
app.use('/salas', salasRoutes);
app.use('/reservas', reservasRoutes);

app.use((_req, res) => {
  res.status(404).json({ error: 'Rota não encontrada' });
});

export default app;
