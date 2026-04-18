import { Router } from 'express';
import { salas, reservas } from '../data/store.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

const DATA_REGEX = /^\d{4}-\d{2}-\d{2}$/;
const HORA_REGEX = /^\d{2}:\d{2}$/;

router.get('/', (_req, res) => {
  return res.status(200).json(salas);
});

router.get('/disponibilidade', requireAuth, (req, res) => {
  const { data, inicio, fim } = req.query;

  if (!data || String(data).trim() === '') {
    return res.status(400).json({ error: "Parâmetro 'data' é obrigatório" });
  }
  if (!inicio || String(inicio).trim() === '') {
    return res.status(400).json({ error: "Parâmetro 'inicio' é obrigatório" });
  }
  if (!fim || String(fim).trim() === '') {
    return res.status(400).json({ error: "Parâmetro 'fim' é obrigatório" });
  }
  if (!DATA_REGEX.test(data)) {
    return res.status(400).json({ error: 'Formato de data inválido' });
  }
  if (!HORA_REGEX.test(inicio) || !HORA_REGEX.test(fim)) {
    return res.status(400).json({ error: 'Formato de horário inválido' });
  }
  if (inicio >= fim) {
    return res.status(400).json({ error: 'Horário de início deve ser anterior ao horário de término' });
  }

  const reservasAtivas = reservas.filter((r) => r.status === 'ativa' && r.data === data);

  const disponiveis = [];
  const ocupadas = [];

  for (const sala of salas) {
    const conflito = reservasAtivas.find(
      (r) => r.sala.id === sala.id && r.inicio < fim && inicio < r.fim,
    );

    if (conflito) {
      ocupadas.push({
        ...sala,
        reserva: {
          responsavel: conflito.responsavel.nome,
          time: conflito.responsavel.time,
          inicio: conflito.inicio,
          fim: conflito.fim,
        },
      });
    } else {
      disponiveis.push({ ...sala });
    }
  }

  return res.status(200).json({ disponiveis, ocupadas });
});

router.all('/disponibilidade', (_req, res) => {
  res.status(405).json({ error: 'Método não permitido' });
});

export default router;
