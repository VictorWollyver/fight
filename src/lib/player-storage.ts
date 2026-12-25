const NICKNAME_KEY = "nickname";
const hostTokenKey = (roomId: string) => `hostToken:${roomId}`;

export function getNickname() {
	return localStorage.getItem(NICKNAME_KEY)?.trim() ?? "";
}

export function saveHostToken(roomId: string, hostToken: string) {
	sessionStorage.setItem(hostTokenKey(roomId), hostToken);
}

export function getHostToken(roomId: string) {
	return sessionStorage.getItem(hostTokenKey(roomId)) ?? undefined;
}
