require('dotenv').config();
const cors = require('cors');

const app = require('./app'); // 1. Define 'app' FIRST

app.use(cors()); // 2. Now you can use it

const port = process.env.PORT || 3000;
app.listen(port, '0.0.0.0', () => console.log(`Chama API running on port ${port}`));