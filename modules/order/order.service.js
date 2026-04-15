import prisma from "../../lib/prisma.js";
// import { io } from "../../server.js";

export const createOrder = async data => {
	let total = 0;

	const itemsData = [];
   console.log('data',data);
   
	for (const item of data.items) {
		let price = 0;

		if (item.variantId) {
			const variant = await prisma.variant.findUnique({
				where: { id: item.variantId },
			});

			if (!variant) throw new Error("Variant topilmadi");

			if (variant.productId !== item.productId) {
				throw new Error("Variant noto‘g‘ri productga tegishli");
			}

			price = variant.price;
		} else {
			const product = await prisma.product.findUnique({
				where: { id: item.productId },
			}); 

			if (!product) throw new Error("Product topilmadi");

			price = product.price;
		}

		total += price * item.quantity;

		itemsData.push({
			productId: item.productId,
			price,
			quantity: item.quantity,
		});
	}

	const order = await prisma.order.create({
		data: {
			total,
			items: {
				create: itemsData,
			},
		},
		include: { items: true },
	});


	return order;
};

export const getOrders = async () => {
	return prisma.order.findMany({
		include: { items: true },
	});
};
export const updateStatus = async (id, status) => {
	const order = await prisma.order.update({
		where: { id: Number(id) },
		data: { status },
		include: { items: true },
	});

	// 🔥 realtime qaytaramiz
	// io.emit("orderUpdated", order);

	return order;
};
export const getOrderHistory = async (startDate, endDate) => {
	return prisma.order.findMany({
		where: {
			createdAt: {
				gte: startDate ? new Date(startDate) : undefined,
				lte: endDate ? new Date(endDate) : undefined,
			},
		},
		include: { items: true },
		orderBy: { createdAt: "desc" },
	});
};
export const getDailyStats = async () => {
	const orders = await prisma.order.findMany();

	const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
	const totalOrders = orders.length;

	return {
		totalRevenue,
		totalOrders,
	};
};
export const getTopProducts = async () => {
	const items = await prisma.orderItem.findMany();

	const map = {};

	items.forEach(item => {
		if (!map[item.productId]) {
			map[item.productId] = 0;
		}
		map[item.productId] += item.quantity;
		map[item.product] += item.quantity;
	});

	return map;
};
