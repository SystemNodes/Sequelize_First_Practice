const router = require('express').Router();
const {
    createStudent, 
    findAll, 
    findOne, 
    updateStudent, 
    deleteStudent
} = require("../controllers/userController")

router.post("/student", createStudent);
router.get("/student", findAll);
router.get("/student/:id", findOne);
router.put("/student/:id", updateStudent);
router.delete("/student/:id", deleteStudent);

module.exports = router