export type ErrorCode = "INVALID_INPUT" | "WRONG_PASSWORD" | "ROOM_NOT_FOUND" | "NOT_FOUND" | "ROOM_FULL" | "NICKNAME_TAKEN" | "ALREADY_IN_ROOM" | "MATCH_IN_PROGRESS" | "INTERNAL_ERROR";

export type MatchPhase = "LOBBY" | "COUNTDOWN" | "PLAYING" | "FINISHED";

export interface RoomPlayer {
	id: string;
	nickname: string;
	ready: boolean;
	score: number;
}

export interface MatchResult {
	results: { playerId: string; nickname: string; clicks: number; cps: number }[];
	winnerId: string | null;
	reason: "TIME_UP" | "PLAYER_LEFT";
}

export interface RoomState {
	id: string;
	name: string;
	gameMode: "CLASSIC";
	maxPlayers: number;
	phase: MatchPhase;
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
	"player:ready": (payload: { ready: boolean }) => void;
	"match:click": () => void;
}

export interface ServerToClientEvents {
	"room:state": (state: RoomState) => void;
	"match:countdown": (payload: { remainingMs: number }) => void;
	"match:start": (payload: { durationMs: number }) => void;
	"match:score": (payload: { scores: Record<string, number>; remainingMs: number }) => void;
	"match:end": (result: MatchResult) => void;
}
