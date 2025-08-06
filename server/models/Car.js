import mongoose from "mongoose";

const carSchema = new mongoose.Schema({
  brand: String,
  model: String,
  images: [String],
  audios: [String],
  finalScore: Number
}, { timestamps: true });

export default mongoose.model("Car", carSchema);
