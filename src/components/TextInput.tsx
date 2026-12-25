type TextInputProps = React.InputHTMLAttributes<HTMLInputElement>;

const TextInput = ({ className = "", ...rest }: TextInputProps) => {
	return <input className={`w-full p-5 text-2xl outline-none bg-transparent border-[5px] rounded-xl border-black focus-visible:border-blue ${className}`} {...rest} />;
};

export default TextInput;
