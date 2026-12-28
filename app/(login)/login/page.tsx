"use client";

import { useId, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { PhoneNumberInput } from "@/components/ui/phone-number-input";

const DEMO_OTP = "00000";
const DEMO_PHONE = "09121234567";
const DEMO_PHONE_E164 = "+989121234567";

export default function LoginPage() {
  const router = useRouter();
  const [otpStep, setOtpStep] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState(DEMO_PHONE_E164);
  const [otp, setOtp] = useState(DEMO_OTP);
  const [otpError, setOtpError] = useState("");
  const otpId = useId();

  function handleContinue() {
    setOtpError("");
    if (!otpStep) {
      if (phoneNumber) setOtpStep(true);
      return;
    }

    if (otp === DEMO_OTP) router.push("/");
    else setOtpError("کد واردشده صحیح نیست. برای ورود آزمایشی ۰۰۰۰۰ را وارد کنید.");
  }

  return (
    <main className="fixed inset-0 mx-auto flex min-h-dvh w-full max-w-md flex-col justify-between p-4 sm:p-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="size-12 text-white bg-primary/50 flex items-center justify-center rounded-xl">
            MG
          </div>
          <div>
            <h1 className="text-bold">مدگارد</h1>
            <p className="text-xs text-gray-400">
              مرجع پزشکی آنلاین برای ایرانیان
            </p>
          </div>
        </div>
      </div>
      <div>
        <h2 className="text-2xl font-bold mb-2">
          {otpStep ? "کد ورود ۵ رقمی را وارد کنید" : "ورود"}
        </h2>
        <p className="text-sm text-gray-400 font-light mb-3">
          {otpStep ? (
            <>
              به شماره{" "}
              <span className="inline-block" dir="ltr">
                {phoneNumber}
              </span>{" "}
              یک کد ۵ رقمی ارسال کرده‌ایم.
            </>
          ) : (
            "شماره موبایل خود را وارد کنید"
          )}
        </p>
        {otpStep ? (
          <div className="flex flex-col items-center gap-3">
            <label htmlFor={otpId} className="sr-only">
              کد تایید پنج‌رقمی
            </label>
            <InputOTP
              id={otpId}
              maxLength={5}
              inputMode="numeric"
              autoComplete="one-time-code"
              dir="ltr"
              value={otp}
              onChange={(value) => {
                setOtp(value);
                setOtpError("");
              }}
            >
              <InputOTPGroup dir="ltr">
                {Array.from({ length: 5 }, (_, index) => (
                  <InputOTPSlot key={index} index={index} />
                ))}
              </InputOTPGroup>
            </InputOTP>
            <p className="text-xs text-gray-400" dir="rtl">
              کد آزمایشی: ۰۰۰۰۰
            </p>
            <Button
              type="button"
              variant="link"
              size="sm"
              className={"mt-5"}
              onClick={() => {
                setOtpStep(false);
                setOtp(DEMO_OTP);
                setOtpError("");
              }}
            >
              ویرایش شماره موبایل
            </Button>
            {otpError && (
              <p role="alert" className="text-sm text-destructive">
                {otpError}
              </p>
            )}
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            <PhoneNumberInput
              defaultPhoneNumber={DEMO_PHONE}
              onPhoneNumberChange={setPhoneNumber}
            />
            <p className="text-xs text-gray-400" dir="rtl">
              شماره آزمایشی: ۰۹۱۲۱۲۳۴۵۶۷
            </p>
          </div>
        )}
      </div>
      <div>
        <Button
          type="button"
          className="w-full"
          onClick={handleContinue}
          disabled={otpStep ? otp.length !== 5 : phoneNumber.trim().length === 0}
        >
          {otpStep ? "تایید کد" : "ادامه ورود"}
        </Button>
      </div>
    </main>
  );
}
