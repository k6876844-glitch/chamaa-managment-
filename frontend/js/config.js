// Use the local API during development and Render for deployed frontends.
const API_BASE = ['localhost', '127.0.0.1'].includes(window.location.hostname)
	? 'http://localhost:3000/api'
	: 'https://chamaa-managment.onrender.com/api';
