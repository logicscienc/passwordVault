import express from "express";
const router = express.Router();

import {
  createVaultItem,
  getVaultItems,
  getVaultItemById,
  updateVaultItem,
  deleteVaultItem,
} from "../controllers/Vault.js";

import { auth } from "../middlewares/auth.js";

// ********************************************************************************************************
//                                      Vault Routes
// ********************************************************************************************************

// Create a new vault item
router.post("/", auth, createVaultItem);

// Get all vault items for the logged-in user
router.get("/", auth, getVaultItems);

// Get a single vault item by ID
router.get("/:id", auth, getVaultItemById);

// Update a vault item by ID
router.put("/:id", auth, updateVaultItem);

// Delete a vault item by ID
router.delete("/:id", auth, deleteVaultItem);

export default router;
