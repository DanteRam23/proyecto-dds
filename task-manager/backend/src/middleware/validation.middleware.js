const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateAuthRegister(req, res, next) {
  const { nombre, email, password } = req.body;

  if (!nombre) {
    return res.status(400).json({ error: 'El campo nombre es requerido' });
  }
  if (!email) {
    return res.status(400).json({ error: 'El campo email es requerido' });
  }
  if (!EMAIL_REGEX.test(email)) {
    return res.status(400).json({ error: 'El formato del email no es válido' });
  }
  if (!password) {
    return res.status(400).json({ error: 'El campo password es requerido' });
  }
  if (password.length < 6) {
    return res.status(400).json({ error: 'La contraseña debe tener al menos 6 caracteres' });
  }

  return next();
}

export function validateAuthLogin(req, res, next) {
  const { email, password } = req.body;

  if (!email) {
    return res.status(400).json({ error: 'El campo email es requerido' });
  }
  if (!password) {
    return res.status(400).json({ error: 'El campo password es requerido' });
  }

  return next();
}

export function validateProjectCreate(req, res, next) {
  const { codigo, nombre } = req.body;

  if (!codigo) {
    return res.status(400).json({ error: 'El campo codigo es requerido' });
  }
  if (!nombre) {
    return res.status(400).json({ error: 'El campo nombre es requerido' });
  }

  return next();
}

export function validateTaskCreate(req, res, next) {
  const { proyectoId, titulo, responsableId } = req.body;

  if (!proyectoId) {
    return res.status(400).json({ error: 'El campo proyectoId es requerido' });
  }
  if (!titulo) {
    return res.status(400).json({ error: 'El campo titulo es requerido' });
  }
  if (!responsableId) {
    return res.status(400).json({ error: 'El campo responsableId es requerido' });
  }

  return next();
}

export function validateId(req, res, next) {
  const { id } = req.params;

  if (!id || id.trim() === '') {
    return res.status(400).json({ error: 'El parámetro id es requerido' });
  }

  return next();
}
