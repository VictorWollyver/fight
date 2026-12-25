"use client";
import Button from "@/components/Button";
import { useRouter } from "next/navigation";

const LeaveButton = ({ onLeave }: { onLeave: () => void }) => {
	const router = useRouter();

	function handleClickLeave() {
		onLeave();
		router.replace("/rooms");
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
