import prisma from "../../lib/prisma.js";

export const createProduct = async data => {
	return await prisma.product.create({ data });
};

export const getProducts = async () => {
	return await prisma.product.findMany({
		where: { isAvailable: true },
      include: {
         variants:true
      }
	});
};

export const updateProduct = async (id, data) => {
	return await prisma.product.update({
		where: { id: Number(id) },
		data,
	});
};

export const deleteProduct = async id => {
	return await prisma.product.delete({
		where: { id: Number(id) },
	});
};
