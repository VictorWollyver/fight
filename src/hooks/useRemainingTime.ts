"use client";
import { useEffect, useState } from "react";

const TICK_MS = 100;

const getRemaining = (endsAt: number) => Math.max(0, endsAt - performance.now());

export function useRemainingTime(endsAt: number) {
	const [remainingMs, setRemainingMs] = useState(() => getRemaining(endsAt));

	useEffect(() => {
		const update = () => setRemainingMs(getRemaining(endsAt));
		update();
		const timer = setInterval(update, TICK_MS);

		return () => clearInterval(timer);
	}, [endsAt]);

	return remainingMs;
}
