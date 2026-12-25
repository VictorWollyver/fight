export type ErrorCode = "INVALID_INPUT" | "WRONG_PASSWORD" | "ROOM_NOT_FOUND" | "NOT_FOUND" | "ROOM_FULL" | "NICKNAME_TAKEN" | "ALREADY_IN_ROOM" | "INTERNAL_ERROR";

export interface RoomPlayer {
	id: string;
	nickname: string;
}

export interface RoomState {
	id: string;
	name: string;
	gameMode: "CLASSIC";
	maxPlayers: number;
	hostId: string | null;
	players: RoomPlayer[];
}

export interface JoinRequest {
	roomId: string;
	nickname: string;
	password?: string;
	hostToken?: string;
}

export type JoinResponse = { ok: true; playerId: string; playerToken: string; state: RoomState } | { ok: false; code: ErrorCode; message: string };

export interface ClientToServerEvents {
	"room:join": (payload: JoinRequest, respond: (response: JoinResponse) => void) => void;
	"room:leave": () => void;
}

export interface ServerToClientEvents {
	"room:state": (state: RoomState) => void;
}
