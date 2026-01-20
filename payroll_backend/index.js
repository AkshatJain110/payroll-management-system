const express = require('express');
const testRoutes = require('./routes/test.routes');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use('/api', testRoutes);

app.get('/', (req, res) => {
  res.send('Payroll Backend Server is Running - UPDATED');
});


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});