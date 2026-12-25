import type { ErrorCode } from "@/lib/events";
import { z } from "zod";

export class ApiError extends Error {
	constructor(
		readonly code: ErrorCode | "API_OFFLINE",
		message: string,
	) {
		super(message);
	}
}

export default function apiError(error: unknown) {
	if (error instanceof z.ZodError) {
		return {
			data: null,
			errorCode: null,
			ok: false,
			errorMessage: error.issues[0].message,
			successMessage: "",
			alreadyFetched: true,
		};
	}

	if (error instanceof Error) {
		return {
			data: null,
			errorCode: error instanceof ApiError ? error.code : null,
			ok: false,
			errorMessage: error.message,
			successMessage: "",
			alreadyFetched: true,
		};
	}

	return {
		data: null,
		errorCode: null,
		ok: false,
		errorMessage: "Erro genérico",
		successMessage: "",
		alreadyFetched: true,
	};
}
