"use client";
import type { ErrorCode, JoinResponse, RoomState } from "@/lib/events";
import { getHostToken, getNickname } from "@/lib/player-storage";
import { getSocket } from "@/lib/socket";
import { useCallback, useEffect, useRef, useState } from "react";

export interface RoomError {
	code: ErrorCode | "NO_NICKNAME" | "CONNECTION_FAILED";
	message: string;
}

interface RoomConnection {
	room: RoomState | null;
	playerId: string | null;
	error: RoomError | null;
}

const CONNECTING: RoomConnection = { room: null, playerId: null, error: null };

export function useRoom(roomId: string) {
	const [connection, setConnection] = useState(CONNECTING);
	const stopRef = useRef(() => {});

	useEffect(() => {
		const nickname = getNickname();

		if (!nickname) {
			setConnection({ ...CONNECTING, error: { code: "NO_NICKNAME", message: "Escolha um nickname na página inicial antes de entrar." } });
			return;
		}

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
			socket.emit("room:join", { roomId, nickname, hostToken: getHostToken(roomId) }, handleJoinResponse);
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
	}, [roomId]);

	const leave = useCallback(() => stopRef.current(), []);

	return { ...connection, leave };
}
