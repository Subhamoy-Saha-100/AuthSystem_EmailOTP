import { Verification_Email_Template, Welcome_Email_Template } from "../libs/EmailTemplate.js";
import { transporter } from "./Email.config.js";

export const SendVerificationCode = async(email,verificationCode)=>{
    try{
        const response = await transporter.sendMail({
                    from: '"Subhamoy\'s AuthSystem" <subhamoysaha778@gmail.com>', // sender address
                    to: email, // list of recipients
                    subject: "Verify your Email", // subject line
                    text: "Verify your Email", // plain text body
                    html: Verification_Email_Template.replace("{verificationCode}", verificationCode), // HTML body
                });
        
        console.log("Message sent: %s", response.messageId);
        console.log("Message ID:", response.messageId);
        console.log("Accepted:", response.accepted);
        console.log("Rejected:", response.rejected);
        console.log("SMTP Response:", response.response);
        return response;
    } catch (error) {
        console.error("Error while sending mail:", error);
        throw error;
    }
}

export const WelcomeEmail = async(email,name)=>{
    try{
        const response = await transporter.sendMail({
                    from: '"Subhamoy\'s AuthSystem" <subhamoysaha778@gmail.com>', // sender address
                    to: email, // list of recipients
                    subject: "Verify your Email", // subject line
                    text: "Verify your Email", // plain text body
                    html: Welcome_Email_Template.replace("{name}", name), // HTML body
                });
        
        console.log("Message sent: %s", response.messageId);
        console.log("Message ID:", response.messageId);
        console.log("Accepted:", response.accepted);
        console.log("Rejected:", response.rejected);
        console.log("SMTP Response:", response.response);
        return response;
    } catch (error) {
        console.error("Error while sending mail:", error);
        throw error;
    }
}