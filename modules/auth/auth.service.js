import prisma from "../../lib/prisma.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const register = async data => {
	const hashedPassword = await bcrypt.hash(data.password, 10);

	const user = await prisma.user.create({
		data: {
			name: data.name,
			email: data.email,
			password: hashedPassword,
			role: data.role, // CASHIER yoki KITCHEN
		},
	});

	return user;
};

export const login = async data => {
	const user = await prisma.user.findUnique({
		where: { email: data.email },
	});

	if (!user) throw new Error("User topilmadi");

	const isMatch = await bcrypt.compare(data.password, user.password);

	if (!isMatch) throw new Error("Parol xato");
   console.log(process.env.JWT_SECRET);
   
	const token = jwt.sign(
		{ id: user.id, role: user.role },
		process.env.JWT_SECRET,
		{
			expiresIn: "1d",
		},
	);

	return { token, user };
};
