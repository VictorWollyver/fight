function required(name: string, value: string | undefined) {
	if (!value) {
		throw new Error(`Falta a variável de ambiente ${name}. Veja o .env.example.`);
	}

	return value;
}

export function getApiUrl() {
	return required("API_URL", process.env.API_URL);
}

export function getSocketUrl() {
	return required("NEXT_PUBLIC_SOCKET_URL", process.env.NEXT_PUBLIC_SOCKET_URL);
}
