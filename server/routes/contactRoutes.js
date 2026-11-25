import { Router } from "express";
import {
  getContacts,
  getTopTags,
  getContactById,
  createContact,
  updateContact,
  deleteContact,
} from "../controllers/contactController.js";
import { protect, editorOnly } from "../middleware/authMiddleware.js";

const router = Router();

// every contact route needs a logged-in user
router.use(protect);

// read routes (editors and viewers)
router.get("/", getContacts);
router.get("/tags/top", getTopTags); // must stay ABOVE "/:id"
router.get("/:id", getContactById);

// write routes (editors only)
router.post("/", editorOnly, createContact);
router.put("/:id", editorOnly, updateContact);
router.delete("/:id", editorOnly, deleteContact);

export default router;