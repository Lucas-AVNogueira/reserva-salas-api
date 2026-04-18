import { Router } from 'express';
import { funcionarios } from '../data/store.js';

const router = Router();

router.post('/login', (req, res) => {
  const { email, senha } = req.body ?? {};

  if (!email || String(email).trim() === '') {
    return res.status(400).json({ error: "Campo 'email' é obrigatório" });
  }
  if (!senha || String(senha).trim() === '') {
    return res.status(400).json({ error: "Campo 'senha' é obrigatório" });
  }

  const funcionario = funcionarios.find(
    (f) => f.email === email && f.senha === senha,
  );

  if (!funcionario) {
    return res.status(401).json({ error: 'Credenciais inválidas' });
  }

  req.session.funcionarioId = funcionario.id;
  req.session.nome = funcionario.nome;
  req.session.email = funcionario.email;

  return res.status(200).json({
    mensagem: 'Login realizado',
    funcionario: { id: funcionario.id, nome: funcionario.nome, email: funcionario.email },
  });
});

router.post('/logout', (req, res) => {
  if (!req.session?.funcionarioId) {
    return res.status(401).json({ error: 'Não autenticado' });
  }

  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ error: 'Erro ao realizar logout' });
    }
    res.clearCookie('connect.sid');
    return res.status(200).json({ mensagem: 'Logout realizado' });
  });
});

router.get('/me', (req, res) => {
  if (!req.session?.funcionarioId) {
    return res.status(401).json({ error: 'Não autenticado' });
  }

  return res.status(200).json({
    id: req.session.funcionarioId,
    nome: req.session.nome,
    email: req.session.email,
  });
});

router.all('/login',  (_req, res) => res.status(405).json({ error: 'Método não permitido' }));
router.all('/logout', (_req, res) => res.status(405).json({ error: 'Método não permitido' }));
router.all('/me',     (_req, res) => res.status(405).json({ error: 'Método não permitido' }));

export default router;
