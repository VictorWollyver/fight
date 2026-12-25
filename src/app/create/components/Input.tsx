interface SelectionInputProps {
	setMatchType: (value: string) => void;
	matchType?: string;
}

type FieldInputProps = React.InputHTMLAttributes<HTMLInputElement>;

type InputProps = SelectionInputProps | (FieldInputProps & { type: "text" });

const FieldInput = (props: FieldInputProps) => {
	return <input className="w-72 p-5 text-2xl outline-none bg-transparent border-[5px] rounded-xl border-black" {...props} />;
};

const SelectionInput = ({ setMatchType, matchType }: SelectionInputProps) => {
	return (
		<select onChange={(e) => setMatchType(e.target.value)} value={matchType} className={`${matchType ? "text-[#fff]" : "text-[#9ca3af]"} w-72 p-5 text-2xl outline-none bg-transparent border-[5px] rounded-xl border-black`} name="privacyRoom" id="">
			<option className="bg-[#0F172A] text-white" value="">
				Selecione
			</option>
			<option className="bg-[#0F172A] text-white" value="PUBLIC">
				Pública
			</option>
			<option className="bg-[#0F172A] text-white" value="PRIVATE">
				Privada
			</option>
		</select>
	);
};

const Input = (props: InputProps) => {
	return <div>{"setMatchType" in props ? <SelectionInput {...props} /> : <FieldInput {...props} />}</div>;
};

export default Input;
