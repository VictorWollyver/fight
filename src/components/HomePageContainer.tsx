"use client";
import TextInput from "@/components/TextInput";
import ErrorMessage from "@/functions/ErrorMessage";
import { getNicknameError } from "@/lib/nickname";
import { getNickname, saveNickname } from "@/lib/player-storage";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const HomePageContainer = () => {
	const router = useRouter();
	const [nickname, setNickname] = useState("");
	const [errorMessage, setErrorMessage] = useState<string | null>(null);

	useEffect(() => {
		setNickname(getNickname());
	}, []);

	function navigate(path: string) {
		const nicknameError = getNicknameError(nickname);
		setErrorMessage(nicknameError);

		if (!nicknameError) {
			saveNickname(nickname);
			router.push(path);
		}
	}

	return (
		<section className="mt-4">
			<TextInput onChange={(event) => setNickname(event.target.value)} value={nickname} type="text" placeholder="Nickname..." aria-label="Nickname" aria-invalid={Boolean(errorMessage)} />
			<div className="text-2xl text-center" aria-live="polite">
				<ErrorMessage errorMessage={errorMessage} />
			</div>

			<button onClick={() => navigate("/create")} type="button" className="text-6xl mt-6 w-full border-[5px] h-24 rounded-xl border-black border-solid">
				CRIAR
			</button>

			<button onClick={() => navigate("/rooms")} type="button" className="text-6xl mt-5 w-full border-[5px] h-24 rounded-xl border-black border-solid">
				SALAS
			</button>
		</section>
	);
};

export default HomePageContainer;
