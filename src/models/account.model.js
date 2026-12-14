const mongoose = require('mongoose');

const accountSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.String,
        ref: "User",
        required: [true, "User is required"],
        unique: true,
        index: true
    },
    status: {
        enum:{
        values: ["ACTIVE", "FROZEN", "CLOSED"],
        message: "Status can only be ACTIVE, FROZEN or CLOSED",
        }
    },
    currency: {
        type: mongoose.Schema.Types.String,
        required: [true, "Currency is required"],
        default: "INR"
    }

}
, {
    timestamps: true,
});


accountSchema.index({ user: 1, status: 1 }); 

const accountModel = mongoose.model("account", accountSchema);

module.exports = accountModel;