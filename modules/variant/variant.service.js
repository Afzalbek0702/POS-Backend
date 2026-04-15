import prisma from "../../lib/prisma.js";

export async function createVariant(data) {
	const variant = await prisma.variant.create({
		data: {
			name: data.name,
			price: data.price,
			productId: data.productId,
		},
	});
	return variant;
}

export async function getVariants() {
	const variants = await prisma.variant.findMany();
	return variants;
}

export async function updateVariant(data) {
	const variant = await prisma.variant.update({
		where: { id: Number(data.id) },
		data: {
			name: data.name,
			price: data.price,
		},
	});
	return variant;
}

export async function deleteVariant(id) {
	await prisma.variant.delete({
		where: { id: Number(id) },
	});
}
