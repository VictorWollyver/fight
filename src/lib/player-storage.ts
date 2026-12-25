import { getNicknameError } from "./nickname";

const NICKNAME_KEY = "nickname";
const hostTokenKey = (roomId: string) => `hostToken:${roomId}`;

export function getNickname() {
	const nickname = localStorage.getItem(NICKNAME_KEY)?.trim() ?? "";

	return getNicknameError(nickname) ? "" : nickname;
}

export function saveNickname(nickname: string) {
	localStorage.setItem(NICKNAME_KEY, nickname.trim());
}

export function saveHostToken(roomId: string, hostToken: string) {
	sessionStorage.setItem(hostTokenKey(roomId), hostToken);
}

export function getHostToken(roomId: string) {
	return sessionStorage.getItem(hostTokenKey(roomId)) ?? undefined;
}
