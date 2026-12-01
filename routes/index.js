const router = require('express').Router();
const apiRoutes = require('./api');
const User = require('./User');
const Note = require('./Note');

router.use('/api', apiRoutes);

router.use((req, res) => {
    res.status(404).send('<h1>😝 404 Error!</h1>');
});

module.exports = router;