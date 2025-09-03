const http = require('http');
const path = require('path');

const cors = require('cors');
const express = require('express');
const port = 8000;

const app = express();

app.use(cors());
app.options('*', cors());

app.use('/dist', express.static(path.join(__dirname, './build')));

var httpServer = http.createServer(app);

httpServer.listen(port, () => {
    console.log(`http://localhost:${port}`);
});
