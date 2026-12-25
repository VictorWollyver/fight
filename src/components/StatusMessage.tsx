interface StatusMessageProps {
	message: string;
	children?: React.ReactNode;
}

const StatusMessage = ({ message, children }: StatusMessageProps) => {
	return (
		<div aria-live="polite" className="grid gap-5 w-[min(560px,calc(100vw-32px))] mx-auto mt-5 text-3xl text-center">
			<p>{message}</p>
			{children}
		</div>
	);
};

export default StatusMessage;
