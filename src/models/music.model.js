const mongoose = require('mongoose') ;

const musicSchema = new mongoose.Schema({

    uri:{
        type: String,
        required: true,
    },

    title:{
        type: String,
        required: true,
        unique: true
    },

    artist:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "userModel",
        required: true,
    }
})

const musicModel = mongoose.model("musicModel", musicSchema)

module.exports = musicModel ;