const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

app.post('/contact', (req, res) => {
    const { name, email, message } = req.body;
    
    // Log the message to the console
    console.log(`New Message from ${name} (${email}): ${message}`);
    
    // In a real scenario, you would use:
    // client.query('INSERT INTO messages(name, email, message) VALUES($1, $2, $3)', [name, email, message])
    
    res.status(200).send({ status: 'Success' });
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
