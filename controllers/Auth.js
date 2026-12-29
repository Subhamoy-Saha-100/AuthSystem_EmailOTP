import { SendVerificationCode, WelcomeEmail } from "../middlewares/Email.js";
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
        await SendVerificationCode(user.email, verificationCode);
        await user.save();
        await WelcomeEmail(user.email,user.name);
        return res.status(200).json({success:true,message:"User register successfully",user});
    }
    catch(err){
        console.error("Registration failed:", err);
        return res.status(500).json({success:false, message:"Unable to send verification email"});
    }
}

export const VerifyEmail = async(req, res)=>{
    try{
        const {code} = req.body;
        const user = await Usermodel.findOne({
            verificationCode:code
        })
        if (!user) {
            return res.status(400).json({success:false, message: "Invalid or Expired Code"});
        }
        user.isVerified = true,
        user.verificationCode=undefined;
        await user.save();
        return res.status(200).json({success:true, message:"Email verified succefully"});
    } catch(error){
        console.log(error);
        return res.status(500).json({success:false,message:"internal server error"});
    }
}
export default register;
