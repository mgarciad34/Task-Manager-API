const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
  const header = req.headers['authorization'];

  if (!header) {
    return res.status(401).json({ error: 'Token no proporcionado' });
  }

  // Acepta "Bearer token" o solo "token"
  const token = header.startsWith('Bearer ')
    ? header.split(' ')[1]
    : header;

  try {
    const decoded = jwt.verify(token, 'CLAVE_SECRETA_SUPER_SEGURA');
    req.userId = decoded.id;   // ← AQUÍ SE GUARDA EL ID DEL USUARIO
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Token inválido' });
  }
};
