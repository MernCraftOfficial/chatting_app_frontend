"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useRouter } from "next/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { User } from "lucide-react";
import { userForgotPassword, userSignin } from "@/api-calls/userApiCalls";
import { Response } from "@/types/common";
import Link from "next/link";
import { useQuery } from "@/contexts/queryContext";
import { Loader } from "@/components/common";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const { loading, call } = useQuery();
  const router = useRouter();
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res: Response = await call(() => userForgotPassword({ email }));

    if (res?.success) {
      router.push("verify-otp");
    }
  };

  return (
    <div className="flex h-[inherit] items-center justify-center p-4 ">
      <Card className="w-full md:min-w-[425px]">
        <CardHeader>
          <CardTitle className="text-2xl">Forgot Password</CardTitle>
          <CardDescription>Enter your email to continue</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="unique_id">User Email</Label>
              <div className="relative">
                <User
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <Input
                  id="unique_id"
                  type="text"
                  placeholder="Enter your registered email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10"
                  autoFocus={true}
                  required={true}
                />
              </div>
            </div>

            <Button type="submit" className="w-full">
              {loading ? <Loader /> : "Send OTP"}
            </Button>

            <div className="text-center text-sm text-gray-600">
              <Link
                href="/auth/signin"
                className="hover:underline text-primary"
              >
                Back to sign in
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
