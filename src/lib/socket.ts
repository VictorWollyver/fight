import { type Socket, io } from "socket.io-client";
import { getSocketUrl } from "./env";
import type { ClientToServerEvents, ServerToClientEvents } from "./events";

export type GameSocket = Socket<ServerToClientEvents, ClientToServerEvents>;

let socket: GameSocket | undefined;

export function getSocket() {
	socket ??= io(getSocketUrl(), { autoConnect: false });

	return socket;
}
