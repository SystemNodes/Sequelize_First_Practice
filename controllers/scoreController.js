const {studentscore} = require('../models')

exports.createScore = async(req, res)=>{
    try {
        const {punctuality,present,absent,totalscore,stateOfOrigin,nationality} = req.body;
        const {studentID} = req.params;

        const createdScore = await studentscore.create({punctuality,present,absent,totalscore,stateOfOrigin,nationality,studentID});

        res.status(200).json({
            message: `Student score created successfully`,
            data: createdScore
        });

    } catch (err) {
        res.status(500).json({
            message: "Internal sever error",
            error: err.message
        });
    }
};


