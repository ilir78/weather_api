const db = require('../config/db');

// --- ROUTE : Récupérer les prévisions ---
exports.getForecastByDate = async (req, res) => {
    const { date, hour } = req.params;
    
    // TRÈS IMPORTANT : Conversion forcée en Entier pour SQL
    const hourNumber = parseInt(hour, 10);

    console.log(`🔍 Tentative de requête : Date=${date}, Heure=${hourNumber}`);

    try {
        // On cherche par date ET par heure séparément (plus fiable)
        // Dans forecastController.js, remplace le bloc db.query :
const result = await db.query(
    `SELECT latitude, longitude, value 
     FROM predictions 
     WHERE timestamp::date = $1 
     AND EXTRACT(HOUR FROM timestamp) = $2`,
    [date, hourNumber]
);

        console.log(`📊 Résultat pour ${hourNumber}h : ${result.rows.length} lignes trouvées.`);

        if (result.rows.length === 0) {
            return res.status(404).json({ 
                message: "Zéro donnée trouvée.",
                debug: { date_cherchee: date, heure_cherchee: hourNumber } 
            });
        }

        res.json({
            metadata: { date, hour: hourNumber, count: result.rows.length },
            data: result.rows
        });
    } catch (err) {
        console.error("❌ ERREUR SQL :", err.message);
        res.status(500).json({ error: "Erreur Base de Données", details: err.message });
    }
};

// --- ROUTE : Voir ce qu'on a en stock ---
exports.getAvailableTimes = async (req, res) => {
    try {
        console.log("🔍 Vérification des heures disponibles en base...");
        // On récupère la liste des heures distinctes pour aider au debug
        const result = await db.query(
            'SELECT DISTINCT hour FROM predictions ORDER BY hour ASC'
        );
        
        res.json({
            available_hours: result.rows.map(r => r.hour)
        });
    } catch (err) {
        console.error("❌ Erreur AvailableTimes :", err.message);
        res.status(500).json({ error: err.message });
    }
};