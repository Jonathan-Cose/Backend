const User = require('../models/userModel');

const login = async (req, res) => {
    const { userName, password } = req.body;
  
    const user = await User.findOne({ userName });

    if (!user) {
      return res.status(404).json({ message: "Invalid username" });
    }
  
    if (password === user.password) {
      return res.json({ message: "Login successful" });
    } else {
      return res.status(401).json({ message: "Invalid password!" });
    }
};

const logout = (req,res)=>{
    try{
       res.status(200).json({
            message:"Logged out successfully"
        })
    }catch(error){
        console.log("logout error");
        res.status(500).json({
            error:"Internal server error in logout"
        })
    }
};

module.exports = { login, logout };
