const User = require("../models/user")
const { PutObjectCommand } = require("@aws-sdk/client-s3");
const crypto = require("crypto");
const s3 = require("../config/s3");
const { GetObjectCommand } = require("@aws-sdk/client-s3");
const { getSignedUrl } = require("@aws-sdk/s3-request-presigner");
const Team = require("../models/team");
const Project = require("../models/project");
const Task = require("../models/tasks");

const getusers= async(req,res)=>{
    try{
        const users=await User.find().select("-password")
        res.status(200).json({
            success:true,
            message:"Users fetched successfully",
            data:users
        })
    }catch(error){
        res.status(500).json({
            success:false,
            message:"not found",
        })
    }        
}

const getuserbyid = async(req,res)=>{
    try{
        console.log(req.user.id)
        const userdata=await User.findById(req.user.id).select("-password")
        res.status(200).json({
            success:true,
            message:"User fetched successfully",
            data:userdata
        })
    }catch(error){
        res.status(500).json({
            success:false,
            message:"Not found",
            data:error
        })
    }        
}

const updateuserprofile=async(req,res,next)=>{
    try{
        const{id,name,email,age}=req.body;

        const update={}
        if(id===undefined){
            return res.status(400).json({
                success:false,
                message:"Id is required"
            })
        }
        if(name!==undefined) update.name=name;
        if(email!==undefined) update.email=email;
        if(age!==undefined) update.age=age;

        if(Object.keys(update).length===0){
            return res.status(400).json({
                success:false,
                message:"Please provide data to update"
            })
        }

        console.log(update)
        const updateduser=await User.findByIdAndUpdate(
            id,
            update,
            {
                new:true,
                runValidators:true
            }).select("-password");
        res.status(200).json({
            success:true,
            message:"User updated successfully",
            data:updateduser
        })
    }catch(error){
        next(error)
    }
}

const uploadProfilePhoto = async (req, res,next) => {
  try {
    // Check whether an image was uploaded
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload an image"
      });
    }

    // Generate a unique filename
    const fileExtension = req.file.mimetype.split("/")[1];
    const fileName = `profile-photos/${req.user.id}/${crypto.randomUUID()}.${fileExtension}`;

    // Upload image to S3
    const command = new PutObjectCommand({
      Bucket: process.env.AWS_S3_BUCKET_NAME,
      Key: fileName,
      Body: req.file.buffer,
      ContentType: req.file.mimetype
    });

    await s3.send(command);
    const updatedUser = await User.findByIdAndUpdate(
        req.user.id,
        {
            profilePhotoKey: fileName
        },
        {
            new: true
        }
    );
    if (!updatedUser) {
        return res.status(404).json({
        success: false,
        message: "User not found"
    });
}
    return res.status(200).json({
      success: true,
      message: "Profile photo uploaded successfully",
      imageKey: fileName
    });

  } catch (error) {
    console.error("Profile photo upload error:", error);

   next(error)
  }
};

const getProfilePhoto = async (req, res) => {
  try {
    // Find the authenticated user's document
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    // Check whether the user has uploaded a photo
    if (!user.profilePhotoKey) {
      return res.status(404).json({
        success: false,
        message: "Profile photo not found"
      });
    }

    // Create a command to retrieve the S3 object
    const command = new GetObjectCommand({
      Bucket: process.env.AWS_S3_BUCKET_NAME,
      Key: user.profilePhotoKey
    });

    // Generate a temporary URL valid for one hour
    const imageUrl = await getSignedUrl(s3, command, {
      expiresIn: 3600
    });

    return res.status(200).json({
      success: true,
      message: "Profile photo retrieved successfully",
      imageUrl
    });

  } catch (error) {
    console.error("Profile photo retrieval error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve profile photo"
    });
  }
};

const getMyDashboard = async (req, res) => {
    try {

        const userId = req.user.id;

        // Get logged-in user details
        const user = await User.findById(userId)
            .select("-password");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        // Get teams where user is leader or member
        const teams = await Team.find({
            $or: [
                { team_leader: userId },
                { team_members: userId }
            ]
        })
        .populate("team_leader", "name email")
        .populate("team_members", "name email");

        // Get projects assigned to user's teams
        const teamIds = teams.map(team => team._id);

        const projects = await Project.find({
            team_id: { $in: teamIds }
        }).populate("team_id", "team_name");

        // Get tasks assigned to logged-in user
        const tasks = await Task.find({
            user_id: userId
        })
        .populate("project_id", "project_id project_name description start_date deadline status")
        .populate("team_id", "team_id team_name")
        .populate("user_id", "name email");

        // Add user's position in each team
        const teamDetails = teams.map(team => ({

            team_id: team.team_id,
            team_name: team.team_name,
            description: team.description,

            position: team.team_leader._id.toString() === userId.toString()
                ? "Team Leader"
                : "Team Member",

            team_leader: team.team_leader,
            team_members: team.team_members,

            projects: projects.filter(project =>
                project.team_id._id.toString() === team._id.toString()
            )

        }));

        res.status(200).json({
            success: true,
            message: "Dashboard data fetched successfully",

            data: {
                user,
                teams: teamDetails,
                projects,
                tasks
            }
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch dashboard data"
        });
    }
};
module.exports = { getusers, getuserbyid, updateuserprofile , uploadProfilePhoto, getProfilePhoto, getMyDashboard}