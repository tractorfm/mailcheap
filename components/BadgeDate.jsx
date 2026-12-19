import { Calendar } from "lucide-react";

export default function BadgeDate({ date }) {
	return (
		<time dateTime={new Date(date).toISOString()} className="inline-flex items-center gap-1 tabular-nums">
			<Calendar aria-hidden="true" className="size-3.5" />
			{new Date(date).toLocaleDateString("ru", { day: "numeric", month: "long", year: "numeric" })}
		</time>
	);
}
