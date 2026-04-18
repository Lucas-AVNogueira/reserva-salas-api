export function requireAuth(req, res, next) {
  if (!req.session?.funcionarioId) {
    return res.status(401).json({ error: 'Não autenticado' });
  }
  next();
}
