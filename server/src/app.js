require('dotenv').config();
const apiRouter = require('./routers/api.routers');
const morgan = require('morgan');
const express = require('express');
const app = express();

const { PORT } = process.env;

app.use(morgan('dev'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use('/api', apiRouter);

app.listen(PORT, () => {
  console.log(`Server started at ${PORT} port`);
});
