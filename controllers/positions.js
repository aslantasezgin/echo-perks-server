const Positions = require("../modules/Positions.js");

const createPosition = async (req, res, next) => {
  try {
    const position = await Positions.create(req.body);
    return res
      .status(200)
      .json({ isSuccess: true, message: "Position created successfully.", position });
  } catch (error) {
    return res.status(500).json({ isSuccess: false, error: error });
  }
};

const getAllPositions = async (rqe, res, next) => {
  try {
    const positions = await Positions.find();
    return res.status(200).json({ isSuccess: true, positions });
  } catch (error) {
    return res.status(500).json({ isSuccess: false, error: error });
  }
};

const updatePosition = async (req, res, next) => {
  const { id } = req.params;
  try {
    const position = await Positions.findByIdAndUpdate(
      id,
      { $set: req.body },
      { new: true }
    );
   return res.status(200).json({
      isSuccess: true,
      message: "Positions updated successfully.",
      position,
    });
  } catch (error) {
   return res.status(500).json({
      isSuccess: false,
      error: error,
    });
  }
};

module.exports = { createPosition, getAllPositions, updatePosition };
