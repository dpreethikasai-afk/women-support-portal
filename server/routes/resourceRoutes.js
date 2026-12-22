
const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const Resource = require("../models/Resource");

// GET ALL RESOURCES
router.get("/", async (req, res) => {
    try {
        console.log("MongoDB State:", mongoose.connection.readyState);
        console.log("Database Name:", mongoose.connection.name);

        const resources = await Resource.find();

        res.status(200).json(resources);
    } catch (error) {
        console.error("Error fetching resources:", error.message);

        res.status(500).json({
            message: error.message
        });
    }
});

// GET RESOURCE BY ID
router.get("/:id", async (req, res) => {
    try {
        const resource = await Resource.findById(req.params.id);

        if (!resource) {
            return res.status(404).json({
                message: "Resource not found"
            });
        }

        res.status(200).json(resource);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// ADD NEW RESOURCE
router.post("/", async (req, res) => {
    try {
        const newResource = new Resource(req.body);

        const savedResource = await newResource.save();

        res.status(201).json(savedResource);
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// UPDATE RESOURCE
router.put("/:id", async (req, res) => {
    try {
        const updatedResource = await Resource.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedResource) {
            return res.status(404).json({
                message: "Resource not found"
            });
        }

        res.status(200).json(updatedResource);
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// DELETE RESOURCE
router.delete("/:id", async (req, res) => {
    try {
        const deletedResource = await Resource.findByIdAndDelete(
            req.params.id
        );

        if (!deletedResource) {
            return res.status(404).json({
                message: "Resource not found"
            });
        }

        res.status(200).json({
            message: "Resource deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;
