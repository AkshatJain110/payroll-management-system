require('dotenv').config();
const express = require('express');
const db = require('./config/db');
const app = express();
const PORT = process.env.PORT || 3000;

const employeeRoutes = require('./routes/employee.routes');
const departmentRoutes = require('./routes/department.routes');
const payrollRoutes = require('./routes/payroll.routes');

app.use(express.json());

app.use('/api/employees', employeeRoutes);
app.use('/api/departments', departmentRoutes);
app.use('/api/payroll', payrollRoutes);

app.get('/', (req, res) => {
  res.send('Payroll Backend Running');
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});



