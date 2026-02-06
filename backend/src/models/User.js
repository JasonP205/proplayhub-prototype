import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    location: {
        type: String,
        required: true,
    },
    birthday: {
        type: Date,
        required: true,
    },
    perferredPlatform: {
        type: String,
        enum: ["PC", "PS", "XBox"],
        required: true, 
    },
    _hashedPassword: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        enum: ["user", "admin"],
        default: "user", 
    }
}, {
    timestamps: true,
});

const User = mongoose.model('User', userSchema);

export default User;