require('dotenv').config(); // Charge les variables du .env
const express = require('express');
const cors = require('cors');
const forecastRoutes = require('./routes/forecastRoutes');

const app = express(); // 1. Initialisation d'abord !
const PORT = process.env.PORT || 5000;

// --- CONFIGURATION ---
app.use(cors()); // 2. Configuration ensuite
app.use(express.json());

// --- LOG DE SECOURS ---
app.use((req, res, next) => {
  console.log(`📢 Appel reçu : ${req.method} ${req.url}`);
  next();
});

// --- ROUTES ---
app.use('/api/forecast', forecastRoutes);

app.get('/', (req, res) => {
    res.send("L'API Météo GraphCast est en ligne ! 🚀");
});

// --- DEMARRAGE ---
app.listen(PORT, () => {
    console.log(`✅ Serveur démarré sur http://localhost:${PORT}`);
});