"use server";
import apiError from "@/functions/apiError";
import { getApiUrl } from "@/lib/env";
import { z } from "zod";

export interface Room {
	id: string;
	name: string;
	hasPassword: boolean;
	gameMode: "CLASSIC";
	playersCount: number;
	maxPlayers: number;
}

async function readBody<T>(response: Response) {
	const body = (await response.json()) as T & { message?: string };

	if (!response.ok) {
		throw new Error(body.message);
	}

	return body;
}

export async function getRooms() {
	try {
		const response = await fetch(`${getApiUrl()}/rooms`, { cache: "no-store" });
		const { data } = await readBody<{ data: Room[] }>(response);

		return { data, ok: true, errorMessage: "", successMessage: "", alreadyFetched: true };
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

		const response = await fetch(`${getApiUrl()}/rooms`, {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify(room),
		});

		const { data, hostToken } = await readBody<{ data: Room; hostToken: string }>(response);

		return { data: { ...data, hostToken }, ok: true, errorMessage: "", successMessage: "Sala criada com sucesso!", alreadyFetched: true };
	} catch (error) {
		return apiError(error);
	}
}

export async function getRoomById(id: string) {
	try {
		const response = await fetch(`${getApiUrl()}/rooms/${encodeURIComponent(id)}`, { cache: "no-store" });
		const { data } = await readBody<{ data: Room }>(response);

		return { data, ok: true, errorMessage: "", successMessage: "", alreadyFetched: true };
	} catch (error) {
		return apiError(error);
	}
}
