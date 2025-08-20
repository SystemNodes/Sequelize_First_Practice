const router = require('express').Router();
const {
    createScore, 
    updateScore
} = require('../controllers/scoreController');

router.post('/score/:studentID', createScore);
// router.put('/score/:id', updateScore)


module.exports = router