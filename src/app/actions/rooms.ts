"use server";
import apiError, { ApiError } from "@/functions/apiError";
import { getApiUrl } from "@/lib/env";
import type { ErrorCode } from "@/lib/events";
import { z } from "zod";

export interface Room {
	id: string;
	name: string;
	hasPassword: boolean;
	gameMode: "CLASSIC";
	playersCount: number;
	maxPlayers: number;
}

async function requestApi<T>(path: string, init?: RequestInit) {
	const url = `${getApiUrl()}${path}`;
	let response: Response;

	try {
		response = await fetch(url, { cache: "no-store", ...init });
	} catch {
		throw new ApiError("API_OFFLINE", "Não foi possível falar com o servidor.");
	}

	if (!response.ok) {
		const { code, message } = (await response.json()) as { code: ErrorCode; message: string };
		throw new ApiError(code, message);
	}

	return (await response.json()) as T;
}

export async function getRooms() {
	try {
		const { data } = await requestApi<{ data: Room[] }>("/rooms");

		return { data, errorCode: null, ok: true, errorMessage: "", successMessage: "", alreadyFetched: true };
	} catch (error) {
		return apiError(error);
	}
}

const PostRoomScheme = z.object({
	name: z.string(),
	password: z.string().optional().nullable(),
	privacyRoom: z.enum(["PUBLIC", "PRIVATE"]),
});

export type PostRoom = z.infer<typeof PostRoomScheme>;

export async function postRoom(state: {}, formData: FormData) {
	const room: PostRoom = {
		name: formData.get("name") as string,
		password: formData.get("password") as string | undefined,
		privacyRoom: formData.get("privacyRoom") as "PUBLIC" | "PRIVATE",
	};

	try {
		PostRoomScheme.parse(room);

		const { data, hostToken } = await requestApi<{ data: Room; hostToken: string }>("/rooms", {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify(room),
		});

		return { data: { ...data, hostToken }, errorCode: null, ok: true, errorMessage: "", successMessage: "Sala criada com sucesso!", alreadyFetched: true };
	} catch (error) {
		return apiError(error);
	}
}

export async function getRoomById(id: string) {
	try {
		const { data } = await requestApi<{ data: Room }>(`/rooms/${encodeURIComponent(id)}`);

		return { data, errorCode: null, ok: true, errorMessage: "", successMessage: "", alreadyFetched: true };
	} catch (error) {
		return apiError(error);
	}
}
