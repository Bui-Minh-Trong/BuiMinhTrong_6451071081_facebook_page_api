const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./swagger');
require('dotenv').config();

const pageRoutes = require('./routes/page.routes');

const app = express();

app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// Swagger UI
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use('/api/page', pageRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Facebook Page API is running!' });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  if (err.response && err.response.data) {
    console.error('Facebook API Error Detail:', JSON.stringify(err.response.data, null, 2));
    return res.status(err.response.status || 500).json({
      success: false,
      error: err.response.data.error ? err.response.data.error.message : err.response.data
    });
  }
  res.status(500).json({ error: err.message });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Swagger UI: http://localhost:${PORT}/api-docs`);
});