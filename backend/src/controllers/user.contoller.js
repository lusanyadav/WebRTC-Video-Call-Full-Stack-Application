import httpStatus, { status } from "http-status";
import { User } from "../models/user.model.js";
import crypto from "crypto";
import { getHashedPassword, verifyPassword } from "../utils/hashPassword.js";
import { Meeting } from "../models/meeting.model.js";
import { error } from "console";


export const register = async (req, res) => {
    
    const { name, username, password } = req.body;

    try {

        if (!name || !username || !password) {
            return res.status(400).json({
              message: "name, username, or password are missing",
              status: false,
            });
        }
        const existingUser = await User.findOne({ username });

        if (existingUser) {
            return res.status(httpStatus.CONFLICT).json({
                message: "User already exists",
                status:false
            })
        }

        const hashedPassword = await getHashedPassword(password);

        const newUser = new User({
            name: name,
            username: username,
            password: hashedPassword
            
        });

        await newUser.save();

        res.status(httpStatus.CREATED).json({
            status:true,
            message: "User is registered successfully",
        })

    } catch (error) {
        console.log(error)
        throw new Error(error);
    }
}

export const login = async (req, res) => {
    
    const { username, password } = req.body;
    try {
        if (!username || !password) {
            return res.status(400).json({
                message:"username or password is missing",
                status:false
            })
        }

        const user = await User.findOne({ username });
        if (!user) {
            return res.status(httpStatus.NOT_FOUND).json({
                message: "User does not exists",
                status:false
            })
        }

        const isPassword = await verifyPassword(password, user.password);
        if(!isPassword){
            return res.status(httpStatus.UNAUTHORIZED).json({
                message: "password is incorrect",
                status:false
            })
        }

        const token = crypto.randomBytes(20).toString("hex");

        user.token = token;
        await user.save();

        res.status(httpStatus.OK).json({
            message: "user logged in successfully",
            token:token,
            status:true,
        })


    } catch (error) {
        throw new Error(error);
    }
}

export const getUserHistory = async(req, res) => {
    const {token} = req.query;

    try {
        const user = await User.findOne({ token: token });
        const meetings = await Meeting.find({ user_id: user.username });
        res.json(meetings)
    } catch (error) {
        throw new Error(error)
    }
} 

export const addToHistory = async(req, res) => {
    const { token, meeting_code } = req.body;
    try {
        const user = await User.findOne({ token: token });
        const newMeeting = new Meeting({
            user_id: user.username,
            meetingCode:meeting_code
        })

        await newMeeting.save();

        res.status(httpStatus.CREATED).json({
            message:"Added code to the history"
        })
    }
    catch {(error) => {
            throw new Error(error);
    }}
}