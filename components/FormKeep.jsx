"use client";

import { startTransition, useActionState, useEffect } from "react";
import { HeartHandshake, Link2Off, Loader2, MailCheck } from "lucide-react";
import CardNotice from "@/components/CardNotice";
import { Button } from "@/components/ui/button";
import { postLinkToken } from "@/lib/link-pages";

// Says yes once the page's script runs, so a link scanner that only loads the page doesn't (lib/link-pages.js). No
// <form>, so nothing posts before the script does.
export default function FormKeep({ token, newsletterName, archiveUrl }) {
	const [state, keep, isPending] = useActionState(postLinkToken.bind(null, "/api/keep", token), null);

	useEffect(() => {
		startTransition(keep);
	}, [keep]);

	if (state?.ok) {
		return (
			<CardNotice icon={MailCheck} tone="success" title={`Подписка на рассылку «${newsletterName}» продлена`}>
				Спасибо! Следующий выпуск придёт вам на почту.
				{archiveUrl && (
					<Button asChild size="lg" variant="outline" className="mt-6 w-full">
						<a href={archiveUrl}>Читать прошлые выпуски</a>
					</Button>
				)}
			</CardNotice>
		);
	}

	if (state?.error === "invalid") {
		return (
			<CardNotice icon={Link2Off} title="Ссылка не работает">
				Возможно, прошло больше 90 дней или вы отписались. Подпишитесь снова, чтобы получать рассылку «{newsletterName}».
				{archiveUrl && (
					<Button asChild size="lg" variant="outline" className="mt-6 w-full">
						<a href={archiveUrl}>Подписаться снова</a>
					</Button>
				)}
			</CardNotice>
		);
	}

	return (
		<CardNotice
			icon={isPending ? Loader2 : HeartHandshake}
			spin={isPending}
			title={`Продлить подписку на рассылку «${newsletterName}»?`}
		>
			{state?.error === "busy"
				? "Слишком много запросов из вашей сети. Попробуйте снова через несколько минут."
				: state?.error
					? "Не удалось продлить подписку. Попробуйте снова через минуту."
					: "Подтвердите, что хотите и дальше получать рассылку."}
			<Button size="lg" disabled={isPending} onClick={() => startTransition(keep)} className="mt-6 w-full">
				{isPending ? "Сохраняем…" : "Да, оставить подписку"}
			</Button>
		</CardNotice>
	);
}
