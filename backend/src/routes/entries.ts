import { Router } from "express";
import { getEntries, postEntry } from "../controllers/entriesController";

const router = Router();

router.get("/", getEntries);
router.post("/", postEntry);

export default router;
