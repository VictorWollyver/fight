"use client";
import { useRemainingTime } from "@/hooks/useRemainingTime";

const Countdown = ({ endsAt }: { endsAt: number }) => {
	const seconds = Math.max(1, Math.ceil(useRemainingTime(endsAt) / 1000));

	return (
		<div className="grid place-content-center h-[60vh]">
			<p className="text-4xl">Prepare-se!</p>
			<p className="title text-[12rem] leading-none">{seconds}</p>
		</div>
	);
};

export default Countdown;
