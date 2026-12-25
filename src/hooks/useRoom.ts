"use client";
import type { ErrorCode, JoinResponse, RoomState } from "@/lib/events";
import { getHostToken } from "@/lib/player-storage";
import { getSocket } from "@/lib/socket";
import { useCallback, useEffect, useRef, useState } from "react";

export interface RoomError {
	code: ErrorCode | "CONNECTION_FAILED";
	message: string;
}

export interface RoomAccess {
	nickname: string;
	password?: string;
}

interface RoomConnection {
	room: RoomState | null;
	playerId: string | null;
	error: RoomError | null;
}

const CONNECTING: RoomConnection = { room: null, playerId: null, error: null };

export function useRoom(roomId: string, access: RoomAccess | null) {
	const [connection, setConnection] = useState(CONNECTING);
	const stopRef = useRef(() => {});

	useEffect(() => {
		if (!access) {
			setConnection(CONNECTING);
			return;
		}

		const { nickname, password } = access;
		const socket = getSocket();
		let active = true;

		function handleJoinResponse(response: JoinResponse) {
			if (!active) {
				return;
			}

			if (response.ok) {
				setConnection({ room: response.state, playerId: response.playerId, error: null });
			} else {
				setConnection({ ...CONNECTING, error: { code: response.code, message: response.message } });
			}
		}

		function handleConnect() {
			socket.emit("room:join", { roomId, nickname, password, hostToken: getHostToken(roomId) }, handleJoinResponse);
		}

		function handleConnectError() {
			setConnection({ ...CONNECTING, error: { code: "CONNECTION_FAILED", message: "Não foi possível conectar ao servidor. Tentando de novo..." } });
		}

		function handleDisconnect() {
			setConnection(CONNECTING);
		}

		function handleState(state: RoomState) {
			setConnection((current) => ({ ...current, room: state }));
		}

		function stop() {
			active = false;
			socket.off("connect", handleConnect);
			socket.off("connect_error", handleConnectError);
			socket.off("disconnect", handleDisconnect);
			socket.off("room:state", handleState);
			socket.disconnect();
		}

		setConnection(CONNECTING);
		socket.on("connect", handleConnect);
		socket.on("connect_error", handleConnectError);
		socket.on("disconnect", handleDisconnect);
		socket.on("room:state", handleState);
		socket.connect();
		stopRef.current = stop;

		return stop;
	}, [roomId, access]);

	const leave = useCallback(() => stopRef.current(), []);

	return { ...connection, leave };
}
