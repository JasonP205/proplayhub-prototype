import mongoose from "mongoose";

const creditCardSchema = new mongoose.Schema({
    cardId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User',
        index: true,
    },
    cardNumber: {
        type: String,
        required: true,
        unique: true,
    },
    cardHolderName: {
        type: String,
        required: true,
    },
    expirationDate: {
        type: Date,
        required: true,
    },
    cvv: {
        type: String,
        required: true,
        maxlength: 3,
    }
}, {
    timestamps: true,
});

const CreditCard = mongoose.model('CreditCard', creditCardSchema);

export default CreditCard;