"use client";
import { useEffect, useState } from "react";
import { type Socket, io } from "socket.io-client";

import type { Room } from "@/app/actions/rooms";
import { getSocketUrl } from "@/lib/env";

const ROUND_TIME = 30; // 30 Segundos de duração de um round

const ClickBox = ({ room }: { room: Room | null }) => {
	const [socket, setSocket] = useState<Socket>();
	const [roundStarted, setRoundStarted] = useState(false);

	const [count, setCount] = useState(0);

	useEffect(() => {
		const socket = io(getSocketUrl(), {
			reconnectionAttempts: 0,
		});
		setSocket(socket);

		socket.on("click", (count: number) => {
			setCount(count);
		});

		return () => {
			socket.disconnect();
		};
	}, []);

	function handleClick(event: React.MouseEvent<HTMLDivElement>) {
		if (!roundStarted) {
			setRoundStarted(true);
			setTimeout(() => {
				setRoundStarted(false);
				socket?.emit("ROUND_END");
			}, ROUND_TIME);
		}
		socket?.emit("click");
	}

	return (
		// biome-ignore lint/a11y/useKeyWithClickEvents: <explanation>
		<div onClick={handleClick} className="w-full mt-10 bg-transparent border-[5px] border-black rounded-xl h-[330px] border-solid cursor-pointer overflow-hidden">
			<h1 className="text-2xl">{count}</h1>
		</div>
	);
};

export default ClickBox;
