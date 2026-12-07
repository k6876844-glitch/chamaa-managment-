const express = require('express');
const cors = require('cors');
const path = require('node:path');
const routes = require('./routes');
const { notFound, errorHandler } = require('./middleware/errorHandler');
const db = require('./config/db');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', async (req, res) => {
	try {
		await db.query('SELECT 1');
		res.json({ status: 'ok' });
	} catch (error) {
		console.error('Database health check failed:', error.message);
		res.status(503).json({ status: 'error', database: 'unavailable' });
	}
});
app.use('/api', routes);

app.use(express.static(path.resolve(__dirname, '../../frontend')));
app.use(notFound);
app.use(errorHandler);

module.exports = app;
