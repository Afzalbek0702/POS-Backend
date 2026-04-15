import prisma from "../../lib/prisma.js";

export async function getCategories() {
	const categories = await prisma.category.findMany();
	return categories;
}

export async function createCategorie(data) {
	const category = await prisma.category.create({
		data: {
			name: data.name,
		},
	});
	return category;
}

export async function updateCategory(id, name) {
	const category = await prisma.category.update({
		where: { id: Number(id) },
		data: {
			name: name,
		},
	});
	return category;
}

export async function deleteCategory(id) {
	await prisma.category.delete({
		where: { id: Number(id) },
	});
}
