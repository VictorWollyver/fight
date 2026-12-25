"use client";
import Button from "@/components/Button";
import { useRouter } from "next/navigation";

const LeaveButton = ({ href, onLeave }: { href: string; onLeave: () => void }) => {
	const router = useRouter();

	function handleClickLeave() {
		onLeave();
		router.replace(href);
	}

	return (
		<div className="mt-4">
			<Button theme="yellow" onClick={handleClickLeave}>
				Sair
			</Button>
		</div>
	);
};

export default LeaveButton;
