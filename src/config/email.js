// config/email.js
const nodemailer = require('nodemailer');

// Transporter configuration (use your SMTP details)
const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT,
    secure: true, // true for 465, false for other ports
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
    }
});

/**
 * Send approval email to astrologer
 * @param {string} email - Recipient email
 * @param {string} name - Recipient name
 */
async function approveEmail(email, name) {
    try {
        const mailOptions = {
            from: `"Astroway" <${process.env.SMTP_USER}>`,
            to: email,
            subject: 'Your account has been approved',
            html: `
                <h2>Hello ${name},</h2>
                <p>Your account has been approved. Please check your dashboard for details.</p>
                <p>Thank you,<br/>${process.env.APP_NAME}</p>
            `
        };

        await transporter.sendMail(mailOptions);
        console.log(`Approval email sent to ${email}`);
    } catch (error) {
        console.error('Error sending approval email:', error);
    }
}


async function requestSubmittedEmail(email, name) {
    try {
        const mailOptions = {
            from: `"${process.env.APP_NAME}" <${process.env.SMTP_USER}>`,
            to: email,
            subject: 'Your onboarding request has been received',
            html: `
                <h2>Hello ${name},</h2>
                <p>Thank you for submitting your onboarding request.</p>
                <p>We have received your details and will verify the information provided. Once verified, you will receive a confirmation email with further instructions.</p>
                <p>If you have any questions, feel free to reach out to our support team.</p>
                <br/>
                <p>Thank you,<br/>${process.env.APP_NAME} Team</p>
            `
        };

        await transporter.sendMail(mailOptions);
        console.log(`Request submitted email sent to ${email}`);
    } catch (error) {
        console.error('Error sending request submitted email:', error);
    }
}

module.exports = {
    approveEmail,
    requestSubmittedEmail
};
