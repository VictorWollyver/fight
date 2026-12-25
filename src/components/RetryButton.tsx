"use client";
import Button from "@/components/Button";
import { useRouter } from "next/navigation";
import { useTransition } from "react";

const RetryButton = () => {
	const router = useRouter();
	const [pending, startTransition] = useTransition();

	return (
		<Button theme="green" disabled={pending} onClick={() => startTransition(() => router.refresh())}>
			{pending ? "Carregando..." : "Tentar de novo"}
		</Button>
	);
};

export default RetryButton;
