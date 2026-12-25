"use client";
import type { Room } from "@/app/actions/rooms";
import { Lock } from "lucide-react";
import { useRouter } from "next/navigation";

interface IRoomItemProps {
	room: Room;
}

const RoomItem = ({ room }: IRoomItemProps) => {
	const router = useRouter();
	async function handleClickJoin() {
		router.push(`/rooms/${room.id}`);
	}

	return (
		<div className="cursor-pointer mt-5 h-24 border-[5px] border-black border-solid rounded-xl flex justify-between items-center px-5 w-full duration-100 hover:bg-[#020617]">
			<div>
				<h2 className="flex items-center gap-3 text-4xl">
					{room.name}
					{room.hasPassword && <Lock role="img" aria-label="Sala com senha" />}
				</h2>
				<p className="text-4xl title">
					{room.playersCount}/{room.maxPlayers}
				</p>
			</div>
			<button onClick={handleClickJoin} type="button" className="border-[3px] px-3 border-black border-solid text-4xl rounded-xl">
				JOIN
			</button>
		</div>
	);
};

export default RoomItem;
