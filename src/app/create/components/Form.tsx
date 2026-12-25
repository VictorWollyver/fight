"use client";

import { useRouter } from "next/navigation";
import React, { startTransition, useActionState, useState } from "react";

import Button from "@/components/Button";
import PasswordInput from "@/components/PasswordInput";
import Input from "./Input";

import { postRoom } from "@/app/actions/rooms";
import ErrorMessage from "@/functions/ErrorMessage";
import SuccessMessage from "@/functions/SuccessMessage";
import { saveHostToken } from "@/lib/player-storage";
import { ArrowLeft } from "lucide-react";

const SubmitButton = ({ pending }: { pending: boolean }) => {
	return (
		<Button type="submit" theme="blue" disabled={pending}>
			{pending ? "Carregando..." : "Criar"}
		</Button>
	);
};

const Form = () => {
	const router = useRouter();
	const [state, action, pending] = useActionState(postRoom, { data: null, errorCode: null, ok: false, errorMessage: "", successMessage: "", alreadyFetched: false });
	const [matchType, setMatchType] = useState("");

	const [formData, setFormData] = useState({
		nome: "",
		tipoSala: matchType,
		senha: "",
	});

	const changeValue = (key: string, value: string) => {
		setFormData({ ...formData, [key]: value });
	};

	function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const data = new FormData(event.currentTarget);
		startTransition(() => action(data));
	}

	// biome-ignore lint/correctness/useExhaustiveDependencies: <explanation>
	React.useEffect(() => {
		if (state.ok && state.data) {
			saveHostToken(state.data.id, state.data.hostToken);
			router.push(`/rooms/${state.data.id}`);
		}
	}, [state.ok]);

	return (
		<form onSubmit={handleSubmit} className="flex flex-col items-center gap-5">
			<Input onChange={(e) => changeValue("nome", e.target.value)} type="text" placeholder="Nome..." name="name" />
			<Input setMatchType={setMatchType} matchType={matchType} />

			{matchType === "PRIVATE" && (
				<div className="w-72">
					<PasswordInput onChange={(e) => changeValue("senha", e.target.value)} placeholder="Senha..." aria-label="Senha da sala" name="password" />
				</div>
			)}

			<ErrorMessage errorMessage={state.errorMessage} />
			<SuccessMessage successMessage={state.successMessage} />
			<div className="grid grid-cols-[auto,1fr] w-full gap-5 mt-3">
				<Button type="button" theme="yellow" onClick={() => router.back()}>
					<ArrowLeft />
				</Button>
				<SubmitButton pending={pending} />
			</div>
		</form>
	);
};

export default Form;
