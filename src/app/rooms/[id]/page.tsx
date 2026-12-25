import { getRoomById } from "@/app/actions/rooms";
import { redirect } from "next/navigation";
import InviteLink from "./InviteLink";
import RoomLobby from "./RoomLobby";

const LobbyPage = async ({ params }: { params: Promise<{ id: string }> }) => {
	const id = (await params).id;
	const { data } = await getRoomById(id);

	if (!data) {
		redirect("/rooms");
	}

	return (
		<main className="w-[min(720px,calc(100vw-32px))]">
			<h1 className="text-6xl sm:text-9xl text-center w-full break-words">
				Sala: <span className="title">{data.name}</span>
			</h1>
			<InviteLink roomId={data.id} />

			<RoomLobby roomId={data.id} hasPassword={data.hasPassword} />
		</main>
	);
};

export default LobbyPage;
