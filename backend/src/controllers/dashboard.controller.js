const EntryModel = require("../models/entry.model.js");

const totalEntriesController = async (req, res) => {
  try {
    const totalEntries = await EntryModel.countDocuments({
      user: req.user.id,
    });

    return res.status(200).json({
      totalEntries,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

const totalStudyHoursController = async (req, res) => {
  try {
    const result = await EntryModel.aggregate([
      {
        $match: {
          user: req.user._id,
        },
      },

      {
        $group: {
          _id: null,
          totalHours: {
            $sum: "$studyDuration",
          },
        },
      },
    ]);

    return res.status(200).json({
      success: true,

      totalHours: result[0]?.totalHours || 0,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,

      message: "Internal server error",
    });
  }
};

const recentTopicsController = async (req, res) => {
  try {
    const recentTopics = await EntryModel.find({
      user: req.user.id,
    })
      .sort({ createdAt: -1 })
      .limit(5);

    return res.status(200).json({
      recentTopics,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  totalEntriesController,
  totalStudyHoursController,
  recentTopicsController,
};
