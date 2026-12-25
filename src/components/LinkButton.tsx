"use client";
import Button from "@/components/Button";
import { useRouter } from "next/navigation";

interface LinkButtonProps {
	href: string;
	theme: "yellow" | "green" | "blue";
	children: React.ReactNode;
}

const LinkButton = ({ href, theme, children }: LinkButtonProps) => {
	const router = useRouter();

	return (
		<Button theme={theme} onClick={() => router.push(href)}>
			{children}
		</Button>
	);
};

export default LinkButton;
