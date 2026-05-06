const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

let datos = [];

app.get('/items', (req, res) => {
  res.json(datos);
});

app.post('/items', (req, res) => {
  datos.push(req.body);

  res.json({ ok: true });
});

app.listen(3000, () => {
  console.log('API corriendo en puerto 3000');
});