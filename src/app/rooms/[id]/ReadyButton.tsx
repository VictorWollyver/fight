import Button from "@/components/Button";

interface ReadyButtonProps {
	ready: boolean;
	onChange: (ready: boolean) => void;
}

const ReadyButton = ({ ready, onChange }: ReadyButtonProps) => {
	return (
		<Button theme={ready ? "yellow" : "green"} aria-pressed={ready} onClick={() => onChange(!ready)}>
			{ready ? "Cancelar" : "Pronto"}
		</Button>
	);
};

export default ReadyButton;
