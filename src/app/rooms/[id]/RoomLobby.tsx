"use client";
import Button from "@/components/Button";
import StatusMessage from "@/components/StatusMessage";
import { type RoomAccess, useRoom } from "@/hooks/useRoom";
import { getHostToken, getNickname, saveNickname } from "@/lib/player-storage";
import { useEffect, useState } from "react";
import Arena from "./Arena";
import Countdown from "./Countdown";
import InviteLink from "./InviteLink";
import LeaveButton from "./LeaveButton";
import Lobby from "./Lobby";
import MatchResult from "./MatchResult";
import NicknameForm from "./NicknameForm";
import PasswordForm from "./PasswordForm";

interface RoomLobbyProps {
	roomId: string;
	name: string;
	hasPassword: boolean;
}

const RoomLobby = ({ roomId, name, hasPassword }: RoomLobbyProps) => {
	const [nickname, setNickname] = useState<string | null>(null);
	const [access, setAccess] = useState<RoomAccess | null>(null);
	const { room, playerId, error, match, leave, setReady, click, dismissResult } = useRoom(roomId, access);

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

	function handleRematch() {
		dismissResult();
		setReady(true);
	}

	const inMatch = Boolean(room && (match?.result || room.phase === "COUNTDOWN" || room.phase === "PLAYING"));

	function renderContent() {
		if (nickname === "" || (nickname && nicknameTaken)) {
			return <NicknameForm initialNickname={nickname} initialError={nicknameTaken ? error.message : null} onSubmit={handleNickname} />;
		}

		if (nickname && (wrongPassword || (hasPassword && !access))) {
			return <PasswordForm errorMessage={wrongPassword ? error.message : null} onSubmit={(password) => setAccess({ nickname, password })} />;
		}

		if (error) {
			return (
				<StatusMessage message={error.message}>
					{access && error.code !== "ROOM_NOT_FOUND" && (
						<Button theme="green" onClick={() => setAccess({ ...access })}>
							Tentar de novo
						</Button>
					)}
				</StatusMessage>
			);
		}

		if (!room) {
			return <StatusMessage message="Entrando na sala..." />;
		}

		if (match?.result) {
			return <MatchResult result={match.result} room={room} playerId={playerId} onRematch={handleRematch} onBack={dismissResult} />;
		}

		if (match && room.phase === "COUNTDOWN") {
			return <Countdown endsAt={match.endsAt} />;
		}

		if (match && room.phase === "PLAYING") {
			return <Arena players={room.players} playerId={playerId} scores={match.scores} endsAt={match.endsAt} onClick={click} />;
		}

		return <Lobby room={room} playerId={playerId} onReady={setReady} />;
	}

	return (
		<section className="text-2xl text-center">
			{!inMatch && (
				<>
					<h1 className="text-6xl sm:text-9xl w-full break-words">
						Sala: <span className="title">{name}</span>
					</h1>
					<InviteLink roomId={roomId} />
				</>
			)}

			<div className="my-6" aria-live={room?.phase === "PLAYING" ? "off" : "polite"}>
				{renderContent()}
			</div>

			<LeaveButton onLeave={leave} />
		</section>
	);
};

export default RoomLobby;
