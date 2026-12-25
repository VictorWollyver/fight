import Button from "@/components/Button";
import type { MatchResult as Result, RoomState } from "@/lib/events";

interface MatchResultProps {
	result: Result;
	room: RoomState;
	playerId: string | null;
	onRematch: () => void;
	onBack: () => void;
}

function getTitle(winnerId: string | null, playerId: string | null) {
	if (!winnerId) {
		return "Empate!";
	}

	return winnerId === playerId ? "Você venceu!" : "Você perdeu!";
}

const MatchResult = ({ result, room, playerId, onRematch, onBack }: MatchResultProps) => {
	const opponents = room.players.filter((player) => player.id !== playerId);
	const waiting = opponents.find((player) => player.ready);
	const ranking = [...result.results].sort((a, b) => b.clicks - a.clicks);
	const locked = room.phase !== "LOBBY";

	return (
		<div className="grid gap-4">
			<h1 className="title text-6xl sm:text-8xl">{getTitle(result.winnerId, playerId)}</h1>
			{result.reason === "PLAYER_LEFT" && <p>O adversário saiu da partida.</p>}

			<ul className="grid gap-4 text-left">
				{ranking.map((player) => (
					<li key={player.playerId} className="flex justify-between items-center gap-4 min-h-24 px-5 border-[5px] border-black rounded-xl">
						<span className="min-w-0 break-words text-4xl">
							{player.nickname}
							{player.playerId === playerId && " (você)"}
						</span>
						<span className="shrink-0 text-right">
							<span className="block text-4xl">{player.clicks} cliques</span>
							<span>{player.cps.toLocaleString("pt-BR")} por segundo</span>
						</span>
					</li>
				))}
			</ul>

			{waiting && <p>{waiting.nickname} quer revanche!</p>}

			{opponents.length > 0 ? (
				<Button theme="green" disabled={locked} onClick={onRematch}>
					Revanche
				</Button>
			) : (
				<Button theme="green" disabled={locked} onClick={onBack}>
					Voltar para a sala
				</Button>
			)}
		</div>
	);
};

export default MatchResult;
