import Button from "@/components/Button";
import LinkButton from "@/components/LinkButton";
import RetryButton from "@/components/RetryButton";
import StatusMessage from "@/components/StatusMessage";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next/types";
import { getRooms } from "../actions/rooms";
import ButtonReload from "./components/ButtonReload";
import RoomsList from "./components/RoomsList";

export const metadata: Metadata = {
	title: "Fight | Rooms",
	description: "Escolha uma sala para jogar!",
	authors: [
		{ name: "Victor Wollyver", url: "www.linkedin.com/in/victorwollyver" },
		{ name: "Renan Gimenez", url: "www.linkedin.com/in/renangimenez" },
	],
};

const Rooms = async () => {
	const { data, errorMessage } = await getRooms();

	return (
		<main>
			<h1 className="title text-9xl text-center">SALAS</h1>
			{!data && (
				<StatusMessage message={errorMessage}>
					<RetryButton />
				</StatusMessage>
			)}
			{data?.length === 0 && (
				<StatusMessage message="Nenhuma sala aberta. Que tal criar a primeira?">
					<LinkButton href="/create" theme="blue">
						Criar sala
					</LinkButton>
				</StatusMessage>
			)}
			{data && data.length > 0 && <RoomsList rooms={data} />}
			<div className="grid justify-between items-center mt-5" style={{ gridTemplateColumns: "auto auto" }}>
				<Link href="/">
					<Button theme="yellow">
						<ArrowLeft />
					</Button>
				</Link>

				<ButtonReload />
			</div>
		</main>
	);
};

export default Rooms;
