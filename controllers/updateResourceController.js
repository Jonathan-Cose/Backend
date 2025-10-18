const DiabetesVisibility = require("../models/diabetesVisibilityModel.js");

const updateDiabetesVisibility = async (req, res) => {
  try {
    const { _id, visibility } = req.body;
    console.log(_id, visibility );
    const result = await DiabetesVisibility.findByIdAndUpdate(
      _id,
      { visibility },
      { new: true } 
    );
    res.status(200).json(result);
  } catch (error) {
    console.error("Update error:", error);
    res.status(500).json({ error: "Failed to update visibility" });
  }
};

module.exports = { updateDiabetesVisibility };
