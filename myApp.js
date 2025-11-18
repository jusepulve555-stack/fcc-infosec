var express = require('express');
var app = express();

var helmet = require('helmet');

app.use(helmet.frameguard({ action: 'deny' }));

module.exports = app;
