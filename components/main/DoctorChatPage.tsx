"use client";

import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type KeyboardEvent,
} from "react";
import Link from "next/link";
import {
  ArrowLeft01Icon,
  Attachment01Icon,
  Mic01Icon,
  StopIcon,
  Sent02Icon,
  Doctor01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { ChatBubble } from "@/components/ui/chat-bubble";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { getInitialMessages, type ChatMessage } from "@/lib/chat-data";
import { getSpecialtyName, type Doctor } from "@/lib/medical-data";

type DoctorChatPageProps = { doctor: Doctor };

function getCurrentTime() {
  return new Intl.DateTimeFormat("fa-IR", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date());
}

export default function DoctorChatPage({
  doctor,
}: DoctorChatPageProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(() =>
    getInitialMessages(doctor.name),
  );
  const [message, setMessage] = useState("");
  const [attachment, setAttachment] = useState("");
  const [voiceUrl, setVoiceUrl] = useState("");
  const [voiceDuration, setVoiceDuration] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [voiceError, setVoiceError] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const recordingStartedAtRef = useRef<number | null>(null);
  const createdVoiceUrlsRef = useRef(new Set<string>());

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (!isRecording) return;

    const timer = window.setInterval(() => {
      if (recordingStartedAtRef.current !== null) {
        setRecordingSeconds(
          Math.floor((Date.now() - recordingStartedAtRef.current) / 1000),
        );
      }
    }, 250);

    return () => window.clearInterval(timer);
  }, [isRecording]);

  useEffect(
    () => () => {
      if (recorderRef.current) {
        recorderRef.current.onstop = null;
        if (recorderRef.current.state !== "inactive") {
          recorderRef.current.stop();
        }
      }
      streamRef.current?.getTracks().forEach((track) => track.stop());
      createdVoiceUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    },
    [],
  );

  function sendMessage() {
    const text = message.trim();
    if (!text && !attachment && !voiceUrl) return;
    setMessages((currentMessages) => [
      ...currentMessages,
      {
        id: `${Date.now()}`,
        text,
        time: getCurrentTime(),
        sentByMe: true,
        attachment: attachment || undefined,
        voiceUrl: voiceUrl || undefined,
        voiceDuration: voiceUrl ? voiceDuration : undefined,
      },
    ]);
    setMessage("");
    setAttachment("");
    setVoiceUrl("");
    setVoiceDuration(0);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      sendMessage();
    }
  }

  function handleAttachment(event: ChangeEvent<HTMLInputElement>) {
    setAttachment(event.target.files?.[0]?.name ?? "");
    event.target.value = "";
  }

  async function toggleRecording() {
    setVoiceError("");

    if (isRecording) {
      recorderRef.current?.stop();
      return;
    }

    if (
      !navigator.mediaDevices?.getUserMedia
      || typeof MediaRecorder === "undefined"
    ) {
      setVoiceError("ضبط پیام صوتی در این مرورگر پشتیبانی نمی‌شود.");
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const recorder = new MediaRecorder(stream);
      const chunks: BlobPart[] = [];

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) chunks.push(event.data);
      };
      recorder.onstop = () => {
        stream.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
        recorderRef.current = null;
        setIsRecording(false);

        if (chunks.length === 0) {
          setVoiceError("صدایی ضبط نشد. دوباره تلاش کنید.");
          recordingStartedAtRef.current = null;
          return;
        }

        const audio = new Blob(chunks, {
          type: recorder.mimeType || "audio/webm",
        });
        const audioUrl = URL.createObjectURL(audio);
        createdVoiceUrlsRef.current.add(audioUrl);
        setVoiceUrl(audioUrl);
        setVoiceDuration(
          Math.max(
            1,
            Math.round(
              (Date.now() - (recordingStartedAtRef.current ?? Date.now()))
                / 1000,
            ),
          ),
        );
        recordingStartedAtRef.current = null;
      };

      recorder.start();
      recorderRef.current = recorder;
      recordingStartedAtRef.current = Date.now();
      setRecordingSeconds(0);
      setIsRecording(true);
    } catch (error) {
      streamRef.current?.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
      const errorName = error instanceof DOMException ? error.name : "";
      setVoiceError(
        errorName === "NotAllowedError" || errorName === "PermissionDeniedError"
          ? "برای ضبط پیام صوتی، اجازه دسترسی به میکروفون را فعال کنید."
          : "دسترسی به میکروفون ممکن نشد. دوباره تلاش کنید.",
      );
    }
  }

  function removeVoiceMessage() {
    if (voiceUrl) {
      URL.revokeObjectURL(voiceUrl);
      createdVoiceUrlsRef.current.delete(voiceUrl);
    }
    setVoiceUrl("");
    setVoiceDuration(0);
  }

  function formatDuration(seconds: number) {
    const minutes = Math.floor(seconds / 60);
    const remainder = seconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(remainder).padStart(2, "0")}`;
  }

  return (
    <div
      className="mx-auto flex h-dvh min-h-0 w-full max-w-4xl flex-col overflow-hidden bg-background sm:px-4 sm:py-4"
      dir="rtl"
    >
      <section className="flex min-h-0 flex-1 flex-col overflow-hidden bg-card sm:rounded-3xl sm:border sm:border-border/70 sm:shadow-sm">
        <header className="z-10 flex shrink-0 items-center gap-3 border-b border-border/70 bg-card px-4 py-3 sm:px-5">
          <Link
            href={`/doctor/${doctor.id}`}
            aria-label={`مشاهده پروفایل ${doctor.name}`}
            className="flex min-w-0 flex-1 items-center gap-3 rounded-xl text-right focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
          >
            <span className="flex size-13 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-sm font-bold text-primary transition hover:bg-primary/15">
              <HugeiconsIcon icon={Doctor01Icon} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-bold">
                {doctor.name}
              </span>
              <span className="mt-0.5 block truncate text-xs text-muted-foreground">
                {getSpecialtyName(doctor.specialtyId)} · {doctor.city}
              </span>
            </span>
          </Link>
          <Link
            href="/chats"
            aria-label="بازگشت به گفتگوها"
            className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-muted text-foreground transition hover:bg-muted/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
          >
            <HugeiconsIcon icon={ArrowLeft01Icon} size={20} />
          </Link>
        </header>

        <div className="flex min-h-0 flex-1 flex-col">
          <div className="flex-1 space-y-4 overflow-y-auto bg-[radial-gradient(circle_at_top,rgba(37,137,220,0.05),transparent_35%)] px-4 py-5 sm:px-6">
            <div className="flex justify-center">
              <span className="rounded-full bg-muted px-3 py-1 text-[10px] text-muted-foreground">
                امروز
              </span>
            </div>
            <div className="space-y-3" aria-live="polite">
              {messages.map((chatMessage) => (
                <ChatBubble
                  key={chatMessage.id}
                  sentByMe={chatMessage.sentByMe}
                  time={chatMessage.time}
                  attachment={chatMessage.attachment}
                  voiceUrl={chatMessage.voiceUrl}
                  voiceDuration={chatMessage.voiceDuration}
                >
                  {chatMessage.text}
                </ChatBubble>
              ))}
              <div ref={messagesEndRef} />
            </div>
          </div>

          <form
            className="shrink-0 border-t border-border/70 bg-card p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:p-4"
            onSubmit={(event) => {
              event.preventDefault();
              sendMessage();
            }}
          >
            {attachment && (
              <div className="mb-2 flex items-center justify-between rounded-xl bg-primary/5 px-3 py-2 text-xs text-primary">
                <span className="min-w-0 truncate">{attachment}</span>
                <button
                  type="button"
                  onClick={() => setAttachment("")}
                  aria-label="حذف فایل پیوست"
                  className="mr-3 shrink-0 rounded-lg px-2 py-1 text-muted-foreground hover:bg-muted"
                >
                  حذف
                </button>
              </div>
            )}
            {voiceUrl && (
              <div className="mb-2 flex items-center justify-between gap-3 rounded-xl bg-primary/5 px-3 py-2">
                <audio
                  controls
                  preload="metadata"
                  src={voiceUrl}
                  aria-label="voice preview"
                  className="h-10 min-w-0 flex-1"
                />
                <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
                  {formatDuration(voiceDuration)}
                </span>
                <button
                  type="button"
                  onClick={removeVoiceMessage}
                  aria-label="delete voice"
                  className="shrink-0 rounded-lg px-2 py-1 text-xs text-muted-foreground hover:bg-muted"
                >
                  حذف
                </button>
              </div>
            )}
            {isRecording && (
              <p
                role="status"
                className="mb-2 flex items-center gap-2 rounded-xl bg-destructive/10 px-3 py-2 text-xs font-medium text-destructive"
              >
                <span className="size-2 animate-pulse rounded-full bg-destructive" />
                در حال ضبط صدا · {formatDuration(recordingSeconds)}
              </p>
            )}
            {voiceError && (
              <p
                role="alert"
                className="mb-2 rounded-lg bg-destructive/10 px-3 py-3 text-xs text-destructive"
              >
                {voiceError}
              </p>
            )}
            <div className="flex items-end gap-2">
              <label className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-2xl bg-muted text-muted-foreground transition hover:bg-primary/10 hover:text-primary">
                <HugeiconsIcon icon={Attachment01Icon} size={20} />
                <span className="sr-only">افزودن فایل</span>
                <input
                  type="file"
                  accept="image/*,.pdf"
                  className="sr-only"
                  onChange={handleAttachment}
                />
              </label>
              <Textarea
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                onKeyDown={handleKeyDown}
                rows={1}
                aria-label="پیام شما"
                placeholder="پیام خود را بنویسید..."
                className="max-h-28 min-h-11 flex-1 rounded-2xl border-border/70 bg-background py-3 text-sm"
              />
              <Button
                type="button"
                variant={isRecording ? "destructive" : "outline"}
                size="icon-lg"
                aria-label={isRecording ? "پایان ضبط صدا" : "ضبط پیام صوتی"}
                aria-pressed={isRecording}
                onClick={toggleRecording}
                disabled={Boolean(voiceUrl)}
                className={`size-11 rounded-2xl ${
                  isRecording ? "animate-pulse" : "text-primary"
                }`}
              >
                <HugeiconsIcon
                  icon={isRecording ? StopIcon : Mic01Icon}
                  size={19}
                />
              </Button>
              <Button
                type="submit"
                size="icon-lg"
                aria-label="ارسال پیام"
                disabled={!message.trim() && !attachment && !voiceUrl}
                className="size-11 rounded-2xl  shadow-primary/20"
              >
                <HugeiconsIcon icon={Sent02Icon} size={19} />
              </Button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
