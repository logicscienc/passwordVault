import VaultItem from "../models/VaultItem.js";

// =======================
//  CREATE NEW VAULT ITEM
// =======================
export const createVaultItem = async (req, res) => {
  try {
    const { title, username, password, url, notes, tags } = req.body;

    // Validate required fields
    if (!title || !password) {
      return res.status(400).json({
        success: false,
        message: "Title and password are required",
      });
    }

    const newItem = await VaultItem.create({
      userId: req.user.id,
      title,
      username,
      password, // already encrypted client-side
      url,
      notes,
      tags,
    });

    return res.status(201).json({
      success: true,
      message: "Vault item created successfully",
      data: newItem,
    });
  } catch (error) {
    console.error("Error creating vault item:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to create vault item",
      error: error.message,
    });
  }
};

// =======================
//  GET ALL ITEMS (for logged-in user)
// =======================
export const getVaultItems = async (req, res) => {
  try {
    const items = await VaultItem.find({ userId: req.user.id }).sort({
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      data: items,
    });
  } catch (error) {
    console.error("Error fetching vault items:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch vault items",
      error: error.message,
    });
  }
};

// =======================
//  GET SINGLE ITEM BY ID
// =======================
export const getVaultItemById = async (req, res) => {
  try {
    const { id } = req.params;
    const item = await VaultItem.findOne({ _id: id, userId: req.user.id });

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Vault item not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: item,
    });
  } catch (error) {
    console.error("Error fetching vault item:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch vault item",
      error: error.message,
    });
  }
};

// =======================
//  UPDATE VAULT ITEM
// =======================
export const updateVaultItem = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, username, password, url, notes, tags } = req.body;

    const updatedItem = await VaultItem.findOneAndUpdate(
      { _id: id, userId: req.user.id },
      { title, username, password, url, notes, tags },
      { new: true, runValidators: true }
    );

    if (!updatedItem) {
      return res.status(404).json({
        success: false,
        message: "Vault item not found or unauthorized",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Vault item updated successfully",
      data: updatedItem,
    });
  } catch (error) {
    console.error("Error updating vault item:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to update vault item",
      error: error.message,
    });
  }
};

// =======================
//  DELETE VAULT ITEM
// =======================
export const deleteVaultItem = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedItem = await VaultItem.findOneAndDelete({
      _id: id,
      userId: req.user.id,
    });

    if (!deletedItem) {
      return res.status(404).json({
        success: false,
        message: "Vault item not found or unauthorized",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Vault item deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting vault item:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to delete vault item",
      error: error.message,
    });
  }
};
