import Usermodel from "../models/User.js";
import bcryptjs from 'bcryptjs';

const register = async(req, res)=>{
    try{
        const {email, password, name} = req.body;
        if(!email || !password || !name){
            return res.status(400).json({success:false, message:"All fields are required"});
        }
        const ExistsUser = await Usermodel.findOne({email});
        if(ExistsUser) {
            return res.status(400).json({success:false, message:"User already register"});
        }
        const hashPassword = await bcryptjs.hashSync(password, 10);
        const verificationCode = Math.floor(100000 + Math.random() * 900000).toString();

        const user = new Usermodel({
            email,
            password:hashPassword,
            name,
            verificationCode
        })

        await user.save();
        return res.status(200).json({success:true,message:"User register successfully",user});
    }
    catch(err){

    }
}
export default register;