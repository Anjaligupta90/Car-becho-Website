import Car from "../models/Car.js";

export const uploadImage = async (req, res) => {
  try {
    const { brand, model } = req.body;
    const filePath = `/uploads/${req.file.filename}`;

    let car = await Car.findOne({ brand, model });
    if (!car) car = await Car.create({ brand, model, images: [], audios: [] });

    car.images.push(filePath);
    await car.save();

    res.json({ message: "✅ Image uploaded successfully", file: filePath });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const uploadAudio = async (req, res) => {
  try {
    const { brand, model } = req.body;
    const filePath = `/uploads/${req.file.filename}`;

    let car = await Car.findOne({ brand, model });
    if (!car) car = await Car.create({ brand, model, images: [], audios: [] });

    car.audios.push(filePath);
    await car.save();

    res.json({ message: "✅ Audio uploaded successfully", file: filePath });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
