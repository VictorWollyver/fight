import { getRoomById } from "@/app/actions/rooms";
import LinkButton from "@/components/LinkButton";
import RetryButton from "@/components/RetryButton";
import StatusMessage from "@/components/StatusMessage";
import RoomLobby from "./RoomLobby";

const LobbyPage = async ({ params }: { params: Promise<{ id: string }> }) => {
	const id = (await params).id;
	const { data, errorCode, errorMessage } = await getRoomById(id);

	if (!data) {
		return (
			<main>
				<StatusMessage message={errorCode === "ROOM_NOT_FOUND" ? "Esta sala não existe mais." : errorMessage}>
					{errorCode !== "ROOM_NOT_FOUND" && <RetryButton />}
					<LinkButton href="/rooms" theme="yellow">
						Ver salas
					</LinkButton>
				</StatusMessage>
			</main>
		);
	}

	return (
		<main className="w-[min(720px,calc(100vw-32px))]">
			<RoomLobby roomId={data.id} name={data.name} hasPassword={data.hasPassword} />
		</main>
	);
};

export default LobbyPage;
