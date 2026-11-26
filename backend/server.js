const express = require('express');
const app = express();

const PORT = 5000;

// Autoriser React à communiquer avec Express
const cors = require('cors');
app.use(cors());

// Notre API
app.get('/api/message', (req, res) => {
    res.json({
        message: 'Bonjour React ! Message reçu depuis Express.'
    });
});

app.listen(PORT, () => {
    console.log(`Serveur démarré sur le port ${PORT}`);
});
