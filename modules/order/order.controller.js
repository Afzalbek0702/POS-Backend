import * as orderService from "./order.service.js";
import { createOrderSchema } from "./order.validation.js";

export const createOrder = async (req, res, next) => {
	try {
		const validated = await createOrderSchema.validateAsync(req.body);

		const order = await orderService.createOrder(validated);
		res.status(201).json(order);
	} catch (err) {
		next(err);
	}
};

export const getOrders = async (req, res, next) => {
	try {
		const orders = await orderService.getOrders();
		res.json(orders);
	} catch (err) {
		next(err);
	}
};
export const updateStatus = async (req, res, next) => {
	try {
		const { status } = req.body;

		const order = await orderService.updateStatus(req.params.id, status);

		res.json(order);
	} catch (err) {
		next(err);
	}
};
export const getOrderHistory = async (req, res, next) => {
	try {
		const { startDate, endDate } = req.query;

		const orders = await orderService.getOrderHistory(startDate, endDate);

		res.json(orders);
	} catch (err) {
		next(err);
	}
};
export const getDailyStats = async (req, res, next) => {
	try {
		const stats = await orderService.getDailyStats();
		res.json(stats);
	} catch (err) {
		next(err);
	}
};
