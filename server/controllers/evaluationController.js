import Car from "../models/Car.js";

// ✅ 1. Evaluate Image (Mock)
export const evaluateImage = async (req, res) => {
  res.json({ message: "✅ Image evaluation completed (mock response)" });
};

// ✅ 2. Write Final Score
export const writeFinalScore = async (req, res) => {
  try {
    const { brand, model, oldprice, yearsold, ownership, location, kmsdriven } = req.body;

    // 🟢 Simple formula (customize as needed)
    let calculatedScore = (parseFloat(oldprice) || 0) - (parseInt(yearsold) || 0) * 1000;

    // ✅ Prevent NaN
    if (isNaN(calculatedScore)) calculatedScore = 0;

    const carData = new Car({
      brand,
      model,
      oldprice: Number(oldprice) || 0,
      yearsold,
      ownership,
      location,
      kmsdriven,
      finalScore: calculatedScore,
    });

    await carData.save();

    res.status(201).json({ message: "✅ Final score saved successfully", car: carData });
  } catch (error) {
    console.error("❌ Error saving final score:", error);
    res.status(500).json({ error: "Failed to save final score" });
  }
};

// ✅ 3. Get Size (Number of Entries)
export const getSize = async (req, res) => {
  try {
    const count = await Car.countDocuments();
    res.json({ Size: count });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch size" });
  }
};

// ✅ 4. ML Display (Mock Machine Learning Score)
export const mlDisplay = async (req, res) => {
  try {
    res.json({ Finalscoreml: 120000 }); // dummy ML score
  } catch (err) {
    res.status(500).json({ error: "ML display error" });
  }
};

// ✅ 5. Final Score Endpoint (Dummy)
export const finalScore = async (req, res) => {
  res.json({ message: "✅ Final Score calculation completed" });
};

// ✅ 6. Display Endpoint (Required by React Frontend)
export const display = async (req, res) => {
  try {
    const lastCar = await Car.findOne().sort({ _id: -1 });
    if (!lastCar) return res.status(404).json({ error: "No records found" });

    res.json({ Finalscore: lastCar.finalScore });
  } catch (err) {
    res.status(500).json({ error: "Display API error" });
  }
};
