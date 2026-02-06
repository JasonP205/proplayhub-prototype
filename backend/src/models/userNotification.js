import mongoose from 'mongoose';

const userNotificationSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User',
        index: true,
    },
    notificationId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'Notification',
        index: true,
    },
    isRead: {
        type: Boolean,
        default: false,
    }
}, {
    timestamps: true,
});

const UserNotification = mongoose.model('UserNotification', userNotificationSchema);

export default UserNotification;