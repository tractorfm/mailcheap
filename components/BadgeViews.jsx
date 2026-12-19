"use client";

import { Eye } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

const compact = new Intl.NumberFormat("ru", { notation: "compact", maximumFractionDigits: 1 });
const number = new Intl.NumberFormat("ru");

export default function BadgeViews({ views, isCompact = false }) {
	const exact = number.format(views || 0);
	const label = `Просмотров: ${exact}`;

	return (
		<Tooltip>
			<TooltipTrigger asChild>
				<span className="inline-flex items-center gap-1 tabular-nums">
					<Eye aria-hidden="true" className="size-3.5" />
					<span aria-hidden="true">{isCompact ? compact.format(views || 0) : exact}</span>
					<span className="sr-only">{label}</span>
				</span>
			</TooltipTrigger>
			<TooltipContent>
				{label}
			</TooltipContent>
		</Tooltip>
	);
}
