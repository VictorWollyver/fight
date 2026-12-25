import { getRoomById } from "@/app/actions/rooms";
import { redirect } from "next/navigation";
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
			<div className="flex flex-col sm:flex-row gap-4 sm:gap-6 mt-6">
				<input type="text" value={`${process.env.FRONT_URL}/rooms/${data.id}`} readOnly className="text-2xl sm:text-4xl w-full min-w-0 px-4 border-[5px] h-24 rounded-xl border-black border-solid bg-transparent" />

				<button type="button" className="text-4xl px-10 border-[5px] h-24 rounded-xl border-black border-solid">
					COPIAR
				</button>
			</div>

			<RoomLobby roomId={data.id} hasPassword={data.hasPassword} />
		</main>
	);
};

export default LobbyPage;
