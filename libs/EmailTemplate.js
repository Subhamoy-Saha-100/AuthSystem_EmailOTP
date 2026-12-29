
export const Verification_Email_Template = `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>

<body style="margin:0; padding:0; background:#f4f4f7; font-family:Arial,sans-serif;">

    <div style="max-width:600px; margin:40px auto; background:#ffffff; border-radius:12px; overflow:hidden;">

        <div style="background:#4f46e5; padding:30px; text-align:center; color:white;">
            <h1 style="margin:0;">Email Verification</h1>
            <p style="margin:10px 0 0;">Secure your account</p>
        </div>

        <div style="padding:35px; text-align:center;">

            <h2 style="color:#222;">Hello!</h2>

            <p style="color:#555; font-size:15px; line-height:1.6;">
                Thank you for registering with us.
                Please use the verification code below
                to verify your email address.
            </p>

            <div style="
                background:#eef2ff;
                padding:20px;
                margin:25px 0;
                border-radius:8px;
            ">
                <h1 style="
                    color:#4f46e5;
                    letter-spacing:8px;
                    margin:0;
                    font-size:32px;
                ">
                    {verificationCode}
                </h1>
            </div>

            <p style="color:#777; font-size:14px;">
                This verification code is valid for 24 hours.
            </p>

            <p style="color:#777; font-size:13px;">
                If you did not create an account,
                please ignore this email.
            </p>

        </div>

        <div style="background:#f9fafb; padding:20px; text-align:center;">
            <p style="color:#999; font-size:12px; margin:0;">
                © ${new Date().getFullYear()} Your Company.
                All rights reserved.
            </p>
        </div>

    </div>

</body>
</html>
`;


// ========================================
// WELCOME EMAIL TEMPLATE
// ========================================

export const Welcome_Email_Template = `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>

<body style="margin:0; padding:0; background:#f4f4f7; font-family:Arial,sans-serif;">

    <div style="max-width:600px; margin:40px auto; background:#ffffff; border-radius:12px; overflow:hidden;">

        <div style="background:#16a34a; padding:35px; text-align:center; color:white;">
            <h1 style="margin:0;">Welcome Aboard!</h1>
            <p style="margin:10px 0 0;">Your journey starts here.</p>
        </div>

        <div style="padding:35px;">

            <h2 style="color:#222;">
                Hello {name},
            </h2>

            <p style="color:#555; font-size:15px; line-height:1.7;">
                Congratulations! Your email address has been
                successfully verified.
            </p>

            <p style="color:#555; font-size:15px; line-height:1.7;">
                Your account is now ready to use.
                We are excited to have you as a member
                of our community.
            </p>

            <div style="text-align:center; margin:30px 0;">
                <span style="
                    background:#16a34a;
                    color:white;
                    padding:14px 30px;
                    border-radius:6px;
                    font-weight:bold;
                    display:inline-block;
                ">
                    Account Verified ✓
                </span>
            </div>

            <p style="color:#555; font-size:14px;">
                Thank you for joining us!
            </p>

            <p style="color:#555;">
                Best Regards,<br>
                <b>Your Company Team</b>
            </p>

        </div>

        <div style="background:#f9fafb; padding:20px; text-align:center;">
            <p style="color:#999; font-size:12px; margin:0;">
                © ${new Date().getFullYear()} Your Company.
                All rights reserved.
            </p>
        </div>

    </div>

</body>
</html>
`;