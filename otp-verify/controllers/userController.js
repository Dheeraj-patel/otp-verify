const user = require('../models/user');
const otp = require('../models/otp');

function generateOTP() {
    const otp = Math.floor(100000 + Math.random() * 900000);
    return otp.toString();
}

exports.register = async (req, res) => {
    const { contact } = req.body;
    try {
        const [userRecord, created] = await user.findOrCreate({ where: { contact } });
        if (!created) {
            return res.status(400).json({ message: 'User already exists' });
        }
        const otpCode = generateOTP();
        const expireAt = new Date(Date.now() + 5 * 60 * 1000);
        
        await otp.create({ contact, otp: otpCode, expireAt });
        console.log(otpCode);
        res.status(200).json({ message: 'OTP sent successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error registering user', error: error.message });
    }
};

exports.sendOTP = async (req, res) => {
    const { contact } = req.body;
    try {
        const otp = generateOTP();
        const expireAt = new Date(Date.now() + 5 * 60 * 1000);
        await otp.create({ contact, otp, expireAt });
        res.status(200).json({ message: 'OTP sent successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error sending OTP' });
    }
};

exports.verifyOTP = async (req, res) => {
    const { contact, otp: otpCode } = req.body;
    try {
        const otpRecord = await otp.findOne({ where: { contact, otp: otpCode } });
        if (!otpRecord) {
            return res.status(400).json({ message: 'Invalid OTP' });
        }
        if (otpRecord.expireAt < new Date()) {
            return res.status(400).json({ message: 'OTP expired' });
        }
        await user.update({ isVerified: true }, { where: { contact } });
        await otp.destroy({ where: { contact } });
        res.status(200).json({ message: 'OTP verified successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error verifying OTP' });
    }
};

exports.getProfile = async (req, res) => {
    const { contact } = req.body;
    try {
        const userRecord = await user.findOne({ where: { contact } });
        if (!userRecord) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json({ contact: userRecord.contact, isVerified: userRecord.isVerified });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching user profile' });
    }
};



