const Task = require('../models/Task')

module.exports = {
    async getAll(req, res) {
        const tasks = await Task.find({ userId: req.userId });
        res.json(tasks);
    },

    async create(req, res) {
        try {
            const task = await Task.create({
                title: req.body.title,
                completed: false,
                userId: req.userId
            });

            res.json(task);
        } catch (error) {
            console.error('Error al crear tarea:', error);
            res.status(500).json({ error: 'Error interno al crear tarea' });
        }
    },

    async update(req, res) {
        const { id } = req.params;
        const updated = await Task.findByIdAndUpdate(id, req.body, { new: true });
        res.json(updated);
    },

    async delete(req, res) {
        const { id } = req.params;
        await Task.findByIdAndDelete(id);
        res.json({ message: 'Tarea eliminada' });
    }
}