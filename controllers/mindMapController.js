const MindMap = require('../models/MindMap');

// Create new mind map
exports.createMindMap = async (req, res) => {
    try {
        const mindMap = new MindMap(req.body);
        await mindMap.save();
        res.status(201).json(mindMap);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Get all mind maps
exports.getAllMindMaps = async (req, res) => {
  try {
    const mindMaps = await MindMap.find();
    res.json(mindMaps);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// Get mind map by ID
exports.getMindMap = async (req, res) => {
    try {
        const mindMap = await MindMap.findById(req.params.id);
        if (!mindMap) return res.status(404).json({ message: 'MindMap not found' });
        res.json(mindMap);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Update mind map
exports.updateMindMap = async (req, res) => {
    try {
        const mindMap = await MindMap.findByIdAndUpdate(
            req.params.id, 
            req.body,         
            { new: true }     
        );

        if (!mindMap) return res.status(404).json({ message: 'MindMap not found' });

        res.json(mindMap);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.deleteMindMap = async (req, res) => {
    try {
        const mindMap = await MindMap.findByIdAndDelete(req.params.id);

        if (!mindMap) return res.status(404).json({ message: 'MindMap not found' });

        res.json({ message: 'MindMap deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};