require('dotenv').config();
const express = require('express');
const axios = require('axios');
const app = express();

app.set('view engine', 'pug');
app.use(express.static(__dirname + '/public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const PRIVATE_APP_ACCESS = process.env.PRIVATE_APP_ACCESS_TOKEN;

const OBJECT_ID = "2-225913572"; 

// Homepage
app.get('/', async (req, res) => {
    const customObjectUrl = `https://api.hubapi.com/crm/v3/objects/${OBJECT_ID}?properties=name,team,car_number`;
    
    const headers = {
        Authorization: `Bearer ${PRIVATE_APP_ACCESS}`,
        'Content-Type': 'application/json'
    };

    try {
        // Call HubSpot API
        const response = await axios.get(customObjectUrl, { headers });
        const data = response.data.results;
        
        // Render the homepage template with the data
        res.render('homepage', { 
            title: 'F1 Drivers | Integrating With HubSpot I Practicum', 
            data 
        });      
    } catch (error) {
        console.error(error);
    }
});

// Show the form
app.get('/update-cobj', (req, res) => {
    res.render('updates', { 
        title: 'Update Custom Object Form | Integrating With HubSpot I Practicum' 
    });
});

// Handle the form submission
app.post('/update-cobj', async (req, res) => {
    const createUrl = `https://api.hubapi.com/crm/v3/objects/${OBJECT_ID}`;
    const headers = {
        Authorization: `Bearer ${PRIVATE_APP_ACCESS}`,
        'Content-Type': 'application/json'
    };

    const newDriver = {
        properties: {
            "name": req.body.name,
            "team": req.body.team,
            "car_number": req.body.car_number
        }
    };

    try {
        await axios.post(createUrl, newDriver, { headers });
        res.redirect('/');
    } catch (error) {
        console.error(error);
        res.send('Error creating driver. Check console for details.');
    }
});

// Start the server
app.listen(3000, () => console.log('Listening on http://localhost:3000'));