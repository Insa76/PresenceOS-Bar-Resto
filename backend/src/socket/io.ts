import { Server } from "socket.io";

let io: Server;

export function setIO(server: Server) {
  io = server;
}

export function getIO() {
  if (!io) {
    throw new Error("Socket.IO no inicializado");
  }
  return io;
}