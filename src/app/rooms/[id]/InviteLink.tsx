"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const COPIED_MESSAGE_MS = 2000;

const subscribe = () => () => {};
const getOrigin = () => window.location.origin;
const getServerOrigin = () => "";

const InviteLink = ({ roomId }: { roomId: string }) => {
	const origin = useSyncExternalStore(subscribe, getOrigin, getServerOrigin);
	const [copiedAt, setCopiedAt] = useState(0);
	const inputRef = useRef<HTMLInputElement>(null);
	const link = `${origin}/rooms/${roomId}`;

	useEffect(() => {
		if (!copiedAt) {
			return;
		}

		const timer = setTimeout(() => setCopiedAt(0), COPIED_MESSAGE_MS);

		return () => clearTimeout(timer);
	}, [copiedAt]);

	async function handleCopy() {
		try {
			await navigator.clipboard.writeText(link);
			setCopiedAt(Date.now());
		} catch {
			inputRef.current?.focus();
			inputRef.current?.select();
		}
	}

	return (
		<div className="flex flex-col sm:flex-row gap-4 sm:gap-6 mt-6">
			<input ref={inputRef} type="text" value={link} readOnly aria-label="Link da sala" className="text-2xl sm:text-4xl w-full min-w-0 px-4 border-[5px] h-24 rounded-xl border-black border-solid bg-transparent" />

			<button type="button" onClick={handleCopy} aria-live="polite" className="text-4xl sm:w-56 shrink-0 border-[5px] h-24 rounded-xl border-black border-solid">
				{copiedAt ? "COPIADO!" : "COPIAR"}
			</button>
		</div>
	);
};

export default InviteLink;
