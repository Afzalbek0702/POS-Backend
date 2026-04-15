import express from "express";
import cors from "cors";
import morgan from "morgan";
import helmet from "helmet";
import "dotenv/config";

import authRoutes from "./modules/auth/auth.routes.js";
import productRoutes from "./modules/product/product.routes.js";
import orderRoutes from "./modules/order/order.routes.js";
import categorieRoutes from "./modules/categorie/categorie.routes.js";
import varinatRoutes from "./modules/variant/variant.routes.js";

import { errorMiddleware } from "./middleware/error.middleware.js";

const app = express();

// app.use(cors());
// app.use(helmet());
app.use(express.json());
// app.use(morgan("dev"));

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/categories", categorieRoutes);
// for varaint
app.use("/api/product/", varinatRoutes);

app.get("/", (req, res) => {
	res.status(200).json({ message: "Server Succuess Running" });
});

app.use(errorMiddleware);

app.listen(process.env.PORT || 5000, () => console.log("Server Running"));

// export default app;
