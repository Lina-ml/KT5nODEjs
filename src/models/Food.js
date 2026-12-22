import mongoose from "mongoose";

const foodSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true,
        trim: true
    },
    price:{
        type: Number,
        required: true,
        trim: true
    },
    description:{
        type: String,
        required: true,
        trim: true
    },
    images: {
        type: Array,
      },
      category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category", // ссылка
        required: true,
      }

 })

 export default mongoose.model("Food", foodSchema);