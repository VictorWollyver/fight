"use client";
import type { ErrorCode, JoinResponse, MatchResult, RoomState } from "@/lib/events";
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

export interface Match {
	endsAt: number;
	scores: Record<string, number>;
	result: MatchResult | null;
}

interface RoomConnection {
	room: RoomState | null;
	playerId: string | null;
	error: RoomError | null;
	match: Match | null;
}

const CONNECTING: RoomConnection = { room: null, playerId: null, error: null, match: null };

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
				setConnection({ ...CONNECTING, room: response.state, playerId: response.playerId });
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

		function startTimer(durationMs: number) {
			const endsAt = performance.now() + durationMs;
			setConnection((current) => ({ ...current, match: { endsAt, scores: {}, result: null } }));
		}

		const handleCountdown = ({ remainingMs }: { remainingMs: number }) => startTimer(remainingMs);
		const handleStart = ({ durationMs }: { durationMs: number }) => startTimer(durationMs);

		function handleScore({ scores, remainingMs }: { scores: Record<string, number>; remainingMs: number }) {
			const endsAt = performance.now() + remainingMs;
			setConnection((current) => ({ ...current, match: { endsAt, scores, result: null } }));
		}

		function handleEnd(result: MatchResult) {
			setConnection((current) => ({ ...current, match: { endsAt: 0, scores: {}, result } }));
		}

		function stop() {
			active = false;
			socket.off("connect", handleConnect);
			socket.off("connect_error", handleConnectError);
			socket.off("disconnect", handleDisconnect);
			socket.off("room:state", handleState);
			socket.off("match:countdown", handleCountdown);
			socket.off("match:start", handleStart);
			socket.off("match:score", handleScore);
			socket.off("match:end", handleEnd);
			socket.disconnect();
		}

		setConnection(CONNECTING);
		socket.on("connect", handleConnect);
		socket.on("connect_error", handleConnectError);
		socket.on("disconnect", handleDisconnect);
		socket.on("room:state", handleState);
		socket.on("match:countdown", handleCountdown);
		socket.on("match:start", handleStart);
		socket.on("match:score", handleScore);
		socket.on("match:end", handleEnd);
		socket.connect();
		stopRef.current = stop;

		return stop;
	}, [roomId, access]);

	const leave = useCallback(() => stopRef.current(), []);

	const setReady = useCallback((ready: boolean) => {
		getSocket().emit("player:ready", { ready });
	}, []);

	const click = useCallback(() => {
		getSocket().emit("match:click");
	}, []);

	const dismissResult = useCallback(() => {
		setConnection((current) => ({ ...current, match: null }));
	}, []);

	return { ...connection, leave, setReady, click, dismissResult };
}
