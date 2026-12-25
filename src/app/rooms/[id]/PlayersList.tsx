import type { RoomState } from "@/lib/events";

const PlayersList = ({ room, playerId }: { room: RoomState; playerId: string | null }) => {
	const freeSlots = Array.from({ length: room.maxPlayers - room.players.length }, (_, index) => `vaga-${index}`);

	return (
		<ul className="grid gap-4 text-left">
			{room.players.map((player) => (
				<li key={player.id} className="flex justify-between items-center gap-4 min-h-24 px-5 text-4xl border-[5px] border-black rounded-xl">
					<span className="min-w-0 break-words">
						{player.nickname}
						{player.id === playerId && " (você)"}
					</span>
					<span className="flex gap-4 shrink-0">
						{player.id === room.hostId && <span className="text-yellow">DONO</span>}
						{player.ready && <span className="text-green">PRONTO</span>}
					</span>
				</li>
			))}
			{freeSlots.map((slot) => (
				<li key={slot} className="flex items-center min-h-24 px-5 text-4xl border-[5px] border-black border-dashed rounded-xl">
					<span className="title">Vaga livre</span>
				</li>
			))}
		</ul>
	);
};

export default PlayersList;
