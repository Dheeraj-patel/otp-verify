const express = require('express');
const bodParser = require('body-parser');
const sequelize = require('./config/database');
const userRoutes = require('./routes/userRoutes');
const app = express();
app.use(bodParser.json());
app.use('/api', userRoutes);
sequelize.sync().then(() => {
    console.log('Database synced successfully');
}).catch((error) => {
    console.error('Error syncing database:', error);
});
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
