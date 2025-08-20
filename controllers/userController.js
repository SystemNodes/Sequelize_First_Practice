const {studentdb} = require('../models')

exports.createStudent = async(req, res) => {
    try {
        const {fullName,Class,age,sex,classTeacher} = req.body
        const newStudentdb = await studentdb.create({fullName,Class,age,sex,classTeacher})
        
        res.status(200).json({
            message: "New student successfully onboarded",
            data: newStudentdb
        });
    }catch (err) {
        res.status(500).json({
            message: "Internal server error",
            error: err.message
        });
    }
};

exports.findAll = async(req, res) => {
    try{
        const allStudent = await studentdb.findAll()
        
        res.status(200).json({
            message: "Kindly find below all students",
            data: allStudent
        });
    } catch(err) {
        res.status(500).json({
            message: "Internal server error",
            error: err.message
        });
    }
};

exports.findOne = async(req, res) => {
    try {
        const {id} = req.params;
        const getOne = await studentdb.findByPk(id);
        
        res.status(200).json({
            message: "Kindly find below the requested student",
            data: getOne
        });
    }catch (err){
        res.status(500).json({
            message: "Internal server error",
            error: err.message
        });
    }
};

exports.updateStudent = async (req, res) => {
    try {
        const { id } = req.params;
        const { fullName, Class, age, sex, stateOfOrigin, nationality, classTeacher } = req.body;
        const [updated] = await studentdb.update(
            { fullName, Class, age, sex, stateOfOrigin, nationality, classTeacher },
            { where: { id } }
        );

        if (updated) {
            const updatedStudent = await studentdb.findByPk(id);
            return res.status(200).json({
                message: "Student record successfully updated",
                data: updatedStudent
            });
        }

        res.status(404).json({
            message: `Student with id ${id} not found`
        });
    } catch (err) {
        res.status(500).json({
            message: "Internal server error",
            error: err.message
        });
    }
};

exports.deleteStudent = async (req, res) => {
    try {
        const { id } = req.params;

        const deleted = await studentdb.destroy({
            where: { id }
        });

        if (deleted) {
            return res.status(200).json({
                message: `Student with id: ${id}, has been deleted successfully`
            });
        }

        res.status(404).json({
            message: `Student with id ${id} not found`
        });
    } catch (err) {
        res.status(500).json({
            message: "Internal server error",
            error: err.message
        });
    }
};

