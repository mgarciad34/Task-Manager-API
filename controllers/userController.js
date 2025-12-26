const User = require('../models/User')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

module.exports = {
    async register(req, res) {
        try {
            const { name, email, password, rpassword } = req.body;

            // Comprobar si el usuario existe
            const usuarioExiste = await User.findOne({ email });
            if (usuarioExiste) {
                return res.status(400).json({ error: 'El email ya está registrado' });
            }

            // Comprobar contraseñas
            if (password !== rpassword) {
                return res.status(400).json({ error: 'Las contraseñas no coinciden' });
            }

            // Encriptar contraseña
            const hashedPassword = await bcrypt.hash(password, 10);

            // Crear usuario
            const user = await User.create({
                name,
                email,
                password: hashedPassword
            });

            res.json({ message: "Usuario registrado correctamente", user });

        } catch (error) {
            console.error('Error en el registro:', error);
            res.status(500).json({ error: 'Error interno' });
        }
    },

    async login(req, res) {
        try {
            const { email, password } = req.body;

            const user = await User.findOne({ email });
            if (!user) {
                return res.status(400).json({ error: 'Credenciales incorrectas' });
            }

            const valid = await bcrypt.compare(password, user.password);
            if (!valid) {
                return res.status(400).json({ error: 'Credenciales incorrectas' });
            }

            const token = jwt.sign(
                { id: user._id },
                'CLAVE_SECRETA_SUPER_SEGURA',
                { expiresIn: '1h' }
            );

            res.json({ message: 'Login correcto', token });

        } catch (error) {
            console.error('Error en login:', error);
            res.status(500).json({ error: 'Error interno' });
        }
    }
}
