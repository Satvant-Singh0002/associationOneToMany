const express = require('express');
const router = express.Router();
const studentController = require('../Controllers/studentController');
router.post('/add', studentController.addEntries);
router.put('/update/:id', studentController.updateEntry);
router.delete('/delete/:id',studentController.deleteEntry);
router.get('/get/:id',studentController.getEntriesByid);
router.get('/getAll',studentController.getAllEntries);
module.exports = router;