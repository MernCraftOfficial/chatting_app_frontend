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
import {
  userAccountVerification,
  userResendOtp,
} from "@/api-calls/userApiCalls";
import { useRouter } from "next/navigation";
import { useQuery } from "@/contexts/queryContext";
import { Loader } from "@/components/common";
import { useUser } from "@/contexts/userContext";
import { toast } from "sonner";

export default function InputOTPWithSeparator() {
  const [otp, setOtp] = useState("");
  const { setUser } = useUser();
  const { loading, call } = useQuery();
  const router = useRouter();
  const handleOnSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const res = await call(() => userAccountVerification({ otp }));
    if (res.success) {
      setUser(res.data);
      router.replace("/dashboard");
    }
  };

  const handleResendOtp = async () => {
    const res = await call(() => userResendOtp("type=verify-account"));
    if (res.success) {
      toast("OTP Resend", {
        description: res?.data,
      });
    } else {
      toast("OTP Resend", {
        description: res?.data + " Please clear cookies and continue",
      });
    }
  };

  return (
    <div className="flex h-[inherit] items-center justify-center p-4 ">
      <Card className="w-full md:min-w-[425px]">
        <CardHeader>
          <CardTitle className="text-2xl">Account Verification</CardTitle>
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
            <Button type="button" className="w-full" onClick={handleResendOtp}>
              {loading ? <Loader /> : "Resend"}
            </Button>
            <Button type="submit" className="w-full">
              {loading ? <Loader /> : "Proceed"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
