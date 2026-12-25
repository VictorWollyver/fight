"use client";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import TextInput from "./TextInput";

type PasswordInputProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, "type">;

const PasswordInput = (props: PasswordInputProps) => {
	const [visible, setVisible] = useState(false);

	return (
		<div className="relative">
			<TextInput {...props} type={visible ? "text" : "password"} autoComplete="off" className="pr-16" />
			<button type="button" onClick={() => setVisible(!visible)} aria-label={visible ? "Esconder senha" : "Mostrar senha"} className="absolute inset-y-0 right-0 px-5 rounded-xl">
				{visible ? <EyeOff /> : <Eye />}
			</button>
		</div>
	);
};

export default PasswordInput;
