const express = require("express");

const prisma = require("../prisma");


const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

router.get("/test", (req, res) =>{
    res.json({
        success: true,
        message: 'Road report route is working'
    });
});

router.get("/my-reports", authMiddleware, async(req, res)=>{
  try {

    const userId = req.user.userId;
     
    const reports = await prisma.roadReport.findMany({
        where:{
            reporterId:userId
        },
    });
    return res.json({
        success:true,
        reports,
    });


  } catch (error) {
    console.log("Fetched My  Report Error", error);
    return res.status(500).json({   /// HTTp 500 means interval error eg: the backend couldnot compare with database 

        success:false,
        message:"Road Reports fetch unsuccessfully"
    });
  }
});

router.post("/", authMiddleware , async(req, res)=>{
    try {
        const { roadName, location, issueType, description, lat, lng} = req.body;

        if(!roadName || !location || !issueType || !description){
            return res.status(400).json({
                success: false,
                message: "please fill all the needed information"
            });
        }

        const report = await prisma.roadReport.create({
            data:{
                roadName,
                location, 
                issueType, 
                description,
                reporterId: req.user.userId,
                lat: lat ? Number(lat) : null,
                lng: lng ? Number(lng): null,
            },
        });

        return res.status(201).json({
            success:true,
            message:"road Report successfully submitted", 
            report
        });
    } catch (error) {
        console.error("Create Road Report Error", error);
        return res.status(500).json({
            success: false,
            message: "cannot create a report successfully",
        });

    }
});

module.exports = router;
