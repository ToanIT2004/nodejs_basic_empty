require('dotenv').config();
const express = require('express');
const app = require("./src/app.js")
const db = require('./src/models');

const PORT = process.env.PORT || 3000;

db.sequelize.sync().then(() => {
   console.log('Database synced');
   app.listen(PORT, () => {
      console.log(`Server listening on port ${PORT}`);
   });
});