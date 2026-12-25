"use client";
import Button from "@/components/Button";
import { useRouter } from "next/navigation";

const LeaveButton = () => {
	const router = useRouter();
	function handleClickLeave() {
		router.replace("/rooms");
	}
	return (
		<div className="mt-4 flex-1">
			<Button theme="yellow" onClick={handleClickLeave}>
				Sair
			</Button>
		</div>
	);
};

export default LeaveButton;
