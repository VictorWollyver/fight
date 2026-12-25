"use client";
import ErrorMessage from "@/functions/ErrorMessage";
import { type RoomAccess, useRoom } from "@/hooks/useRoom";
import { getHostToken, getNickname, saveNickname } from "@/lib/player-storage";
import { useEffect, useState } from "react";
import LeaveButton from "./LeaveButton";
import NicknameForm from "./NicknameForm";
import PasswordForm from "./PasswordForm";
import PlayersList from "./PlayersList";

const RoomLobby = ({ roomId, hasPassword }: { roomId: string; hasPassword: boolean }) => {
	const [nickname, setNickname] = useState<string | null>(null);
	const [access, setAccess] = useState<RoomAccess | null>(null);
	const { room, playerId, error, leave } = useRoom(roomId, access);

	useEffect(() => {
		const savedNickname = getNickname();
		setNickname(savedNickname);

		if (savedNickname && (!hasPassword || getHostToken(roomId))) {
			setAccess({ nickname: savedNickname });
		}
	}, [roomId, hasPassword]);

	const wrongPassword = error?.code === "WRONG_PASSWORD";
	const nicknameTaken = error?.code === "NICKNAME_TAKEN";

	function handleNickname(newNickname: string) {
		saveNickname(newNickname);
		setNickname(newNickname);

		if (access || !hasPassword || getHostToken(roomId)) {
			setAccess({ ...access, nickname: newNickname });
		}
	}

	function renderContent() {
		if (nickname === "" || (nickname && nicknameTaken)) {
			return <NicknameForm initialNickname={nickname} initialError={nicknameTaken ? error.message : null} onSubmit={handleNickname} />;
		}

		if (nickname && (wrongPassword || (hasPassword && !access))) {
			return <PasswordForm errorMessage={wrongPassword ? error.message : null} onSubmit={(password) => setAccess({ nickname, password })} />;
		}

		if (error) {
			return <ErrorMessage errorMessage={error.message} />;
		}

		if (!room) {
			return <p className="text-3xl text-center">Entrando na sala...</p>;
		}

		return <PlayersList room={room} playerId={playerId} />;
	}

	return (
		<section className="mt-6 text-2xl text-center" aria-live="polite">
			{renderContent()}

			<LeaveButton onLeave={leave} />
		</section>
	);
};

export default RoomLobby;
