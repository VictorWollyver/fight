"use client";
import Button from "@/components/Button";
import TextInput from "@/components/TextInput";
import ErrorMessage from "@/functions/ErrorMessage";
import { getNicknameError } from "@/lib/nickname";
import { useState } from "react";

interface NicknameFormProps {
	initialNickname: string;
	initialError: string | null;
	onSubmit: (nickname: string) => void;
}

const NicknameForm = ({ initialNickname, initialError, onSubmit }: NicknameFormProps) => {
	const [nickname, setNickname] = useState(initialNickname);
	const [errorMessage, setErrorMessage] = useState(initialError);

	function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const nicknameError = getNicknameError(nickname);
		setErrorMessage(nicknameError);

		if (!nicknameError) {
			onSubmit(nickname.trim());
		}
	}

	return (
		<form onSubmit={handleSubmit} className="grid gap-4">
			<p className="text-3xl text-center">Escolha seu nickname</p>
			<TextInput type="text" value={nickname} onChange={(event) => setNickname(event.target.value)} placeholder="Nickname..." aria-label="Nickname" aria-invalid={Boolean(errorMessage)} />
			<ErrorMessage errorMessage={errorMessage} />
			<Button type="submit" theme="green">
				Entrar
			</Button>
		</form>
	);
};

export default NicknameForm;
