"use client";
import ErrorMessage from "@/functions/ErrorMessage";
import { useRoom } from "@/hooks/useRoom";
import LeaveButton from "./LeaveButton";
import PlayersList from "./PlayersList";

const RoomLobby = ({ roomId }: { roomId: string }) => {
	const { room, playerId, error, leave } = useRoom(roomId);

	return (
		<section className="mt-6" aria-live="polite">
			{error && (
				<div className="text-3xl text-center">
					<ErrorMessage errorMessage={error.message} />
				</div>
			)}
			{!error && !room && <p className="text-3xl text-center">Entrando na sala...</p>}
			{room && <PlayersList room={room} playerId={playerId} />}

			<LeaveButton href={error?.code === "NO_NICKNAME" ? "/" : "/rooms"} onLeave={leave} />
		</section>
	);
};

export default RoomLobby;
