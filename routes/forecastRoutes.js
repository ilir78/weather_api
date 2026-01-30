const express = require('express');
const router = express.Router();
const forecastController = require('../controllers/forecastController');

// 1. Route pour lister les dates dispo (URL : /api/forecast/available-times)
router.get('/available-times', forecastController.getAvailableTimes);

// 2. Route pour obtenir les données par date et heure (URL : /api/forecast/2023-01-09/12)
router.get('/:date/:hour', forecastController.getForecastByDate);

module.exports = router;