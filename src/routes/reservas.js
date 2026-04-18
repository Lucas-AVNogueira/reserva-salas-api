import { Router } from 'express';
import { salas, reservas, funcionarios, incrementId } from '../data/store.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

const DATA_REGEX = /^\d{4}-\d{2}-\d{2}$/;
const HORA_REGEX = /^\d{2}:\d{2}$/;

router.post('/', requireAuth, (req, res) => {
  const { sala_id, data, inicio, fim } = req.body ?? {};

  if (sala_id === undefined || sala_id === null || String(sala_id).trim() === '') {
    return res.status(400).json({ error: "Campo 'sala_id' é obrigatório" });
  }
  if (!data || String(data).trim() === '') {
    return res.status(400).json({ error: "Campo 'data' é obrigatório" });
  }
  if (!inicio || String(inicio).trim() === '') {
    return res.status(400).json({ error: "Campo 'inicio' é obrigatório" });
  }
  if (!fim || String(fim).trim() === '') {
    return res.status(400).json({ error: "Campo 'fim' é obrigatório" });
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

  const salaIdNum = Number(sala_id);
  const sala = salas.find((s) => s.id === salaIdNum);
  if (!sala) {
    return res.status(400).json({ error: 'Sala não encontrada' });
  }

  const datetimeInicio = new Date(`${data}T${inicio}:00`);
  if (datetimeInicio < new Date()) {
    return res.status(400).json({ error: 'Não é possível criar reservas no passado' });
  }

  const conflito = reservas.find(
    (r) =>
      r.status === 'ativa' &&
      r.sala.id === sala.id &&
      r.data === data &&
      r.inicio < fim &&
      inicio < r.fim,
  );
  if (conflito) {
    return res.status(409).json({ error: 'Sala já reservada neste horário' });
  }

  const funcionario = funcionarios.find((f) => f.id === req.session.funcionarioId);

  const novaReserva = {
    id: incrementId(),
    sala: { id: sala.id, nome: sala.nome, capacidade: sala.capacidade },
    responsavel: { id: funcionario.id, nome: funcionario.nome, email: funcionario.email, time: funcionario.time },
    data,
    inicio,
    fim,
    status: 'ativa',
  };

  reservas.push(novaReserva);
  return res.status(201).json(novaReserva);
});

router.delete('/:id', requireAuth, (req, res) => {
  const id = Number(req.params.id);
  const reserva = reservas.find((r) => r.id === id && r.status === 'ativa');

  if (!reserva) {
    return res.status(404).json({ error: 'Reserva não encontrada' });
  }
  if (reserva.responsavel.id !== req.session.funcionarioId) {
    return res.status(403).json({ error: 'Sem permissão para cancelar esta reserva' });
  }

  const datetimeInicio = new Date(`${reserva.data}T${reserva.inicio}:00`);
  if (datetimeInicio < new Date()) {
    return res.status(422).json({ error: 'Não é possível cancelar uma reserva que já ocorreu' });
  }

  reserva.status = 'cancelada';
  return res.status(200).json({ mensagem: 'Reserva cancelada', id: reserva.id });
});

router.all('/', (_req, res) => res.status(405).json({ error: 'Método não permitido' }));

export default router;
