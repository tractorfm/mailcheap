"use client";

import { startTransition, useActionState, useEffect } from "react";
import { Link2Off, Loader2, MailCheck } from "lucide-react";
import CardNotice from "@/components/CardNotice";
import { Button } from "@/components/ui/button";
import { postLinkToken } from "@/lib/link-pages";

// Confirms once the page's script runs, so a link scanner that only loads the page doesn't (lib/link-pages.js). No
// <form>, so nothing posts before the script does.
export default function FormConfirm({ token, newsletterName, fromName, fromEmail, archiveUrl }) {
	const [state, confirm, isPending] = useActionState(postLinkToken.bind(null, "/api/confirm", token), null);

	useEffect(() => {
		startTransition(confirm);
	}, [confirm]);

	if (state?.ok) {
		return (
			<CardNotice icon={MailCheck} tone="success" title="Подписка подтверждена">
				Следующий выпуск рассылки «{newsletterName}» придёт от{" "}
				<span className="font-medium text-foreground">{fromName || fromEmail}</span>
				{fromName && ` (${fromEmail})`}. Если письмо попадёт в «Промоакции», переместите его в «Несортированные».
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
				Возможно, прошло больше 30 дней. Подпишитесь снова и откройте ссылку из нового письма.
			</CardNotice>
		);
	}

	return (
		<CardNotice
			icon={isPending ? Loader2 : MailCheck}
			spin={isPending}
			title={`Подтвердите подписку на рассылку «${newsletterName}»`}
		>
			{state?.error === "busy"
				? "Слишком много запросов из вашей сети. Попробуйте снова через несколько минут."
				: state?.error
					? "Не удалось подтвердить подписку. Попробуйте снова через минуту."
					: "Подтвердите подписку, чтобы получить следующий выпуск."}
			<Button size="lg" disabled={isPending} onClick={() => startTransition(confirm)} className="mt-6 w-full">
				{isPending ? "Подтверждаем…" : "Подтвердить подписку"}
			</Button>
		</CardNotice>
	);
}
