"use client";

import { useRouter } from "next/navigation";
import React, { startTransition, useActionState, useState } from "react";

import Button from "@/components/Button";
import Input from "./Input";

import { postRoom } from "@/app/actions/rooms";
import ErrorMessage from "@/functions/ErrorMessage";
import SuccessMessage from "@/functions/SuccessMessage";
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
	const [state, action, pending] = useActionState(postRoom, { data: null, ok: false, errorMessage: "", successMessage: "", alreadyFetched: false });
	const [matchType, setMatchType] = useState("");

	const [formData, setFormData] = useState({
		nome: "",
		tipoSala: matchType,
		senha: "",
	});

	const changeValue = (key: string, value: string) => {
		setFormData({ ...formData, [key]: value });
	};

	// O React 19 limpa o formulário depois de um `action`. Enviando pelo onSubmit, o que foi digitado continua na tela se der erro.
	function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const data = new FormData(event.currentTarget);
		startTransition(() => action(data));
	}

	// biome-ignore lint/correctness/useExhaustiveDependencies: <explanation>
	React.useEffect(() => {
		if (state.ok) {
			router.push(`/rooms/${state.data?.id}`);
		}
	}, [state.ok]);

	return (
		<form onSubmit={handleSubmit} className="flex flex-col items-center gap-5">
			<Input onChange={(e) => changeValue("nome", e.target.value)} type="text" placeholder="Nome..." name="name" />
			<Input setMatchType={setMatchType} matchType={matchType} />

			{matchType === "PRIVATE" && <Input onChange={(e) => changeValue("senha", e.target.value)} type="text" placeholder="Senha..." name="password" />}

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
