const mongoose = require('mongoose');

const MindMapSchema = new mongoose.Schema({
    title: { type: String, required: true },
    elements: { type: Array, default: [] },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    createdAt: { type: Date, default: Date.now }
});


module.exports = mongoose.model('MindMap', MindMapSchema);
