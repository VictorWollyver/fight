"use client";
import { useRemainingTime } from "@/hooks/useRemainingTime";
import type { RoomPlayer } from "@/lib/events";
import { useEffect, useRef, useState } from "react";

const FIGHT_MESSAGE_MS = 800;
const SCORE_SETTLE_MS = 500;

interface ArenaProps {
	players: RoomPlayer[];
	playerId: string | null;
	scores: Record<string, number>;
	endsAt: number;
	onClick: () => void;
}

const Arena = ({ players, playerId, scores, endsAt, onClick }: ArenaProps) => {
	const remainingMs = useRemainingTime(endsAt);
	const [myScore, setMyScore] = useState(0);
	const [showFight, setShowFight] = useState(true);
	const lastClickAt = useRef(0);
	const arenaRef = useRef<HTMLButtonElement>(null);

	useEffect(() => {
		arenaRef.current?.focus();
		const timer = setTimeout(() => setShowFight(false), FIGHT_MESSAGE_MS);

		return () => clearTimeout(timer);
	}, []);

	useEffect(() => {
		const serverScore = playerId ? (scores[playerId] ?? 0) : 0;
		const settled = performance.now() - lastClickAt.current > SCORE_SETTLE_MS;
		setMyScore((current) => (settled ? serverScore : Math.max(current, serverScore)));
	}, [scores, playerId]);

	function handleHit() {
		lastClickAt.current = performance.now();
		setMyScore((current) => current + 1);
		onClick();
	}

	function handlePointerDown(event: React.PointerEvent) {
		if (event.button === 0) {
			handleHit();
		}
	}

	function handleKeyDown(event: React.KeyboardEvent) {
		if (event.key !== " " && event.key !== "Enter") {
			return;
		}

		event.preventDefault();

		if (!event.repeat) {
			handleHit();
		}
	}

	return (
		<div className="grid gap-4">
			<p className="title text-8xl leading-none">{Math.ceil(remainingMs / 1000)}</p>

			<ul className="grid grid-cols-2 gap-4">
				{players.map((player) => (
					<li key={player.id} className="min-w-0 px-4 py-2 border-[5px] border-black rounded-xl">
						<p className="truncate">{player.id === playerId ? "Você" : player.nickname}</p>
						<p className="text-6xl">{player.id === playerId ? myScore : (scores[player.id] ?? 0)}</p>
					</li>
				))}
			</ul>

			<button
				ref={arenaRef}
				type="button"
				onPointerDown={handlePointerDown}
				onKeyDown={handleKeyDown}
				onContextMenu={(event) => event.preventDefault()}
				className="h-[40vh] min-h-52 w-full text-6xl select-none touch-manipulation cursor-pointer border-[5px] border-black rounded-xl outline-none focus-visible:border-blue active:bg-black/20"
			>
				{showFight ? "FIGHT!" : "CLIQUE!"}
			</button>
		</div>
	);
};

export default Arena;
