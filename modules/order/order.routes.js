import { Router } from "express";
import { createOrder, getDailyStats, getOrderHistory, getOrders, updateStatus } from "./order.controller.js";
import { checkRole } from "../../middleware/role.middleware.js";
import authMiddleware from "../../middleware/auth.middleware.js";

const router = Router();

router.post("/", authMiddleware, checkRole("CASHIER","ADMIN"), createOrder);
router.get("/", getOrders);
router.patch("/:id/status", updateStatus);
router.get("/history", getOrderHistory);
router.get("/analytics/daily", getDailyStats);
export default router;
