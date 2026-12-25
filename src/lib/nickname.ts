export const NICKNAME_MAX_LENGTH = 16;

export function getNicknameError(nickname: string) {
	const { length } = nickname.trim();

	if (!length) {
		return "O nickname é obrigatório";
	}

	if (length > NICKNAME_MAX_LENGTH) {
		return `O nickname pode ter no máximo ${NICKNAME_MAX_LENGTH} caracteres`;
	}

	return null;
}
