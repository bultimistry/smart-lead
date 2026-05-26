import express from "express";

import {
  createLead,
  getLeads,
  getLead,
  updateLead,
  deleteLead,
} from "../controllers/lead.controller";

import { protect } from "../middlewares/auth.middleware";

import { authorizeRoles } from "../middlewares/role.middleware";

const router = express.Router();

router.use(protect);

router.get("/", getLeads);

router.get("/:id", getLead);

router.post("/", createLead);

router.put(
  "/:id",
  authorizeRoles("admin"),
  updateLead
);

router.delete(
  "/:id",
  authorizeRoles("admin"),
  deleteLead
);

export default router;