const express = require('express');
const router = express.Router();
const { getMindMap, createMindMap, updateMindMap, getAllMindMaps, deleteMindMap } = require('../controllers/mindMapController');

router.post('/', createMindMap);
router.get('/:id', getMindMap);
router.put('/:id', updateMindMap);
router.get('/', getAllMindMaps);
router.delete('/:id', deleteMindMap);


module.exports = router;
