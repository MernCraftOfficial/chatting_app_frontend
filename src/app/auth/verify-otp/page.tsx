"use client";
import React, { FormEvent, useState } from "react";

import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { userOtpVerification } from "@/helpers/userApiCalls";
import { useRouter } from "next/navigation";

export default function InputOTPWithSeparator() {
  const [otp, setOtp] = useState("");
  const router = useRouter();
  const handleOnSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const res = await userOtpVerification({ otp });
    if (res.success) {
      router.replace("reset-password");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-4 ">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl">OTP Verification</CardTitle>
          <CardDescription>Enter the received otp</CardDescription>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={handleOnSubmit}
            className="flex flex-col justify-center items-start gap-5"
          >
            <InputOTP
              maxLength={6}
              required
              name="otp"
              value={otp}
              onChange={(value) => {
                setOtp(value);
              }}
            >
              <InputOTPGroup>
                <InputOTPSlot index={0} />
                <InputOTPSlot index={1} />
              </InputOTPGroup>
              <InputOTPSeparator />
              <InputOTPGroup>
                <InputOTPSlot index={2} />
                <InputOTPSlot index={3} />
              </InputOTPGroup>
              <InputOTPSeparator />
              <InputOTPGroup>
                <InputOTPSlot index={4} />
                <InputOTPSlot index={5} />
              </InputOTPGroup>
            </InputOTP>
            <Button type="submit" className="w-full">
              Proceed
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
