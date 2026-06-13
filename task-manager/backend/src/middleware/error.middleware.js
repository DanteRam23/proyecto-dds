import { NotFoundError, ValidationError, ForbiddenError } from '../errors/index.js';

export default function errorMiddleware(err, req, res, next) {
  if (err.statusCode) {
    return res.status(err.statusCode).json({ error: err.message });
  }

  if (err instanceof NotFoundError) {
    return res.status(404).json({ error: err.message });
  }

  if (err instanceof ValidationError) {
    return res.status(400).json({ error: err.message });
  }

  if (err instanceof ForbiddenError) {
    return res.status(403).json({ error: err.message });
  }

  return res.status(500).json({ error: 'Error interno del servidor' });
}
