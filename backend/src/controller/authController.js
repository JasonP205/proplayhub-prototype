import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import CreditCard from '../models/CreditCard.js';
import crypto from 'crypto';
import Session from '../models/Session.js';
import { isUnder14, isValidEmail } from '../utils/validate.js';

const ACCESS_TOKEN_TTL = "30m";
const REFRESH_TOKEN_TTL = 14*24*60*60*1000;

export const register = async (req, res) => {
    try {
        const {username,email,location,birthday,perferredPlatform,password,creditCardNumber,cardHolderName,cardExpiry,cardCVV} =  req.body;
        if (!username || !email || !location || !birthday || !perferredPlatform || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }
        const existingUser = await User.findOne({ $or: [ { username }, { email } ] });
        if (existingUser) {
            return res.status(409).json({ message: "Username or email already in use" });
        }

        if (isUnder14(birthday)) {
            return res.status(400).json({ message: "Users must be at least 14 years old" });
        }

        if (!isValidEmail(email)) {
            return res.status(400).json({ message: "Invalid email format" });
        }

        if (!/^(PC|PS|XBox)$/.test(perferredPlatform)) {
            return res.status(400).json({ message: "Preferred platform must be one of PC, PS, or XBox" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({
            username,
            email,
            location,
            birthday,
            perferredPlatform,
            _hashedPassword: hashedPassword,
        });
        const savedUser = await newUser.save();
        const creditCard = new CreditCard({
            cardId: savedUser._id,
            cardNumber: creditCardNumber,
            cardHolderName: cardHolderName,
            expirationDate: new Date(cardExpiry),
            cvv: cardCVV,
        });
        await creditCard.save();
        return  res.status(201).json({ success: true, message: "User registered successfully" });
    } catch (error) {
        console.error("Error while registering user:", error);
        return res.status(500).json({ success: false, message: "Internal server error" });
    }
};

export const signin = async (req, res) => {
    try {
        const { username, password } = req.body;
        if (!username || !password) {
            return res.status(400).json({ message: "Username and password are required" });
        }
        const user = await User.findOne({ username });
        if (!user) {
            return res.status(401).json({ message: "Invalid username or password" });
        }
        const isMatch = await bcrypt.compare(password, user._hashedPassword);
        if (!isMatch) {
            return res.status(401).json({ message: "Invalid username or password" });
        }
        const accessToken = jwt.sign(
            { userId: user._id, role: user.role },
            process.env.SECRET_KEY,
            { expiresIn: ACCESS_TOKEN_TTL }
        );
        const refreshToken = crypto.randomBytes(64).toString('hex');
        const session = new Session({
            userId: user._id,
            refreshToken,
            expiresAt: new Date(Date.now() + REFRESH_TOKEN_TTL),
        });
        await session.save();
        res.cookie('refreshToken', refreshToken, {
            httpOnly: true,
            secure: true,
            sameSite: 'None',
            maxAge: REFRESH_TOKEN_TTL,
        });
        return res.status(200).json({ accessToken });
    } catch (error) {
        console.error("Error during signin:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

export const signout = async (req, res) => {
    try {
        const { refreshToken } = req.cookies;
        if (refreshToken) {
            await Session.findOneAndDelete({ refreshToken });
            res.clearCookie('refreshToken', {
                httpOnly: true,
                secure: true,
                sameSite: 'None',
            });
        }
        return res.status(200).json({ message: "Signed out successfully" });
    } catch (error) {
        console.error("Error during signout:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

export const refresh = async (req, res) => {
    try {
        const { refreshToken } = req.cookies;
        if (!refreshToken) {
            return res.status(401).json({ message: "Refresh token missing" });
        }
        const session = await Session.findOne({ refreshToken });
        if (!session || session.expiresAt < new Date()) {
            return res.status(401).json({ message: "Invalid or expired refresh token" });
        }
        const user = await User.findById(session.userId);
        if (!user) {
            return res.status(401).json({ message: "User not found" });
        }
        const newAccessToken = jwt.sign(
            { userId: user._id, role: user.role },
            process.env.SECRET_KEY,
            { expiresIn: ACCESS_TOKEN_TTL }
        );
        return res.status(200).json({ accessToken: newAccessToken });
    } catch (error) {
        console.error("Error during token refresh:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
};