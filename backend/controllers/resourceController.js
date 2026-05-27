const Resource = require("../models/Resource");


const getResources = async (req, res) => {
  try {

    const resources = await Resource.find();

    res.status(200).json({
      success: true,
      resources,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};


const createResource = async (req, res) => {
  try {

    const resource = await Resource.create(req.body);

    res.status(201).json({
      success: true,
      resource,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};


const updateResource = async (req, res) => {
  try {

    const resource = await Resource.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
      }
    );

    res.status(200).json({
      success: true,
      resource,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};


const deleteResource = async (req, res) => {
  try {

    await Resource.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Resource Deleted Successfully",
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getResources,
  createResource,
  updateResource,
  deleteResource,
};