import type { RoomState } from "@/lib/events";
import PlayersList from "./PlayersList";
import ReadyButton from "./ReadyButton";

interface LobbyProps {
	room: RoomState;
	playerId: string | null;
	onReady: (ready: boolean) => void;
}

const Lobby = ({ room, playerId, onReady }: LobbyProps) => {
	const me = room.players.find((player) => player.id === playerId);

	return (
		<div className="grid gap-4">
			<PlayersList room={room} playerId={playerId} />

			{room.players.length > 1 ? <ReadyButton ready={me?.ready ?? false} onChange={onReady} /> : <p>Mande o link para um amigo. A partida começa quando os dois estiverem prontos.</p>}
		</div>
	);
};

export default Lobby;
