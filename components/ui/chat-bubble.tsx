import type { ReactNode } from "react";
import { TickDouble01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

type ChatBubbleProps = {
  children: ReactNode;
  time: string;
  sentByMe?: boolean;
  attachment?: string;
  voiceUrl?: string;
  voiceDuration?: number;
};

export function ChatBubble({
  children,
  time,
  sentByMe = false,
  attachment,
  voiceUrl,
  voiceDuration,
}: ChatBubbleProps) {
  return (
    <div className={`flex ${sentByMe ? "justify-start" : "justify-end"}`}>
      <article
        className={`max-w-[85%] rounded-2xl px-3.5 py-2.5  sm:max-w-[75%] ${
          sentByMe
            ? "rounded-br-md bg-primary text-primary-foreground"
            : "rounded-bl-md border border-border/70 bg-card text-card-foreground"
        }`}
      >
        {attachment && (
          <div
            className={`mb-2 rounded-xl px-3 py-2 text-xs ${
              sentByMe ? "bg-white/15" : "bg-muted"
            }`}
          >
            <span className="font-medium">پیوست:</span> {attachment}
          </div>
        )}
        {children && (
          <p className="whitespace-pre-wrap wrap-break-word text-sm leading-6">
            {children}
          </p>
        )}
        {voiceUrl && (
          <div className={children ? "mt-2" : ""}>
            <audio
              controls
              preload="metadata"
              src={voiceUrl}
              aria-label="پیام صوتی"
              className="h-10 max-w-full"
            />
            {voiceDuration !== undefined && (
              <p
                className={`mt-1 text-[10px] ${
                  sentByMe ? "text-white/70" : "text-muted-foreground"
                }`}
              >
                پیام صوتی · {voiceDuration.toLocaleString("fa-IR")} ثانیه
              </p>
            )}
          </div>
        )}
        <div
          className={`mt-1 flex items-center justify-end gap-1 text-[10px] ${
            sentByMe ? "text-white/70" : "text-muted-foreground"
          }`}
          dir="ltr"
        >
          <time>{time}</time>
          {sentByMe && (
            <HugeiconsIcon
              icon={TickDouble01Icon}
              size={13}
              aria-label="ارسال‌شده"
            />
          )}
        </div>
      </article>
    </div>
  );
}
