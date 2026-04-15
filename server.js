// import app from "./app.js";
// import { createServer } from "http";
// import { Server } from "socket.io";

// const PORT = process.env.PORT || 5000;

// const httpServer = createServer(app);

// const io = new Server(httpServer, {
// 	cors: {
// 		origin: "*",
// 	},
// });

// export { io };

// io.on("connection", (socket) => {
// 	console.log("Client ulandi:", socket.id);

// 	socket.on("disconnect", () => {
// 		console.log("Client chiqdi:", socket.id);
// 	});
// });

// httpServer.listen(PORT, () => {
// 	console.log(`Server ishlayapti: ${PORT}`);
// });
