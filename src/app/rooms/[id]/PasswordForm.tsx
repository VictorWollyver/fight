"use client";
import Button from "@/components/Button";
import PasswordInput from "@/components/PasswordInput";
import ErrorMessage from "@/functions/ErrorMessage";
import { useState } from "react";

interface PasswordFormProps {
	errorMessage: string | null;
	onSubmit: (password: string) => void;
}

const PasswordForm = ({ errorMessage, onSubmit }: PasswordFormProps) => {
	const [password, setPassword] = useState("");

	function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
		event.preventDefault();
		onSubmit(password);
	}

	return (
		<form onSubmit={handleSubmit} className="grid gap-4">
			<p className="text-3xl text-center">Esta sala tem senha</p>
			<PasswordInput value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Senha..." aria-label="Senha da sala" required />
			<ErrorMessage errorMessage={errorMessage} />
			<Button type="submit" theme="green">
				Entrar
			</Button>
		</form>
	);
};

export default PasswordForm;
