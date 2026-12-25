function required(name: string, value: string | undefined) {
	if (!value) {
		throw new Error(`Falta a variável de ambiente ${name}. Veja o .env.example.`);
	}

	return value;
}

// Endereço da API usado pelo servidor do Next.
export function getApiUrl() {
	return required("API_URL", process.env.API_URL);
}

// Endereço do socket usado pelo navegador. O Next só troca o valor no build se o nome estiver escrito por inteiro.
export function getSocketUrl() {
	return required("NEXT_PUBLIC_SOCKET_URL", process.env.NEXT_PUBLIC_SOCKET_URL);
}
