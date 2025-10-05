"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Lock } from "lucide-react";
import { ChangeEvent, useState } from "react";
import { EyeButton, Loader } from "@/components/common";
import { userResetPassword } from "@/api-calls/userApiCalls";
import { useRouter } from "next/navigation";
import { useQuery } from "@/contexts/queryContext";

export default function ResetPassword() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordMismatch, setPasswordMismatch] = useState(false);
  const [visible, setVisible] = useState(false);
  const { loading, call } = useQuery();
  const router = useRouter();

  const handlePasswordMismatch = (e: ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
    setPasswordMismatch(e.target.value !== confirmPassword);
  };

  const handleConfirmPasswordMismatch = (e: ChangeEvent<HTMLInputElement>) => {
    setConfirmPassword(e.target.value);
    setPasswordMismatch(e.target.value !== password);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await call(() => userResetPassword({ password }));
    if (res.success) {
      router.replace("signin");
    }
  };

  return (
    <div className="flex h-[inherit] items-center justify-center p-4 ">
      <Card className="w-full md:min-w-[425px]">
        <CardHeader>
          <CardTitle className="text-2xl">Reset password</CardTitle>
          <CardDescription>Enter your new password here</CardDescription>
        </CardHeader>
        <CardContent>
          <form
            id="resetPasswordForm"
            name="resetPasswordForm"
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Lock
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <Input
                  id="password"
                  name="password"
                  type={visible ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={handlePasswordMismatch}
                  className={`pl-10 ${
                    passwordMismatch
                      ? "border-red-500 focus-visible:ring-transparent"
                      : ""
                  }`}
                />
                <EyeButton visible={visible} setVisible={setVisible} />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirm_password">Confirm Password</Label>
              <div className="relative">
                <Lock
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <Input
                  id="confirm_password"
                  type={visible ? "text" : "password"}
                  autoComplete="new-confirm-password"
                  placeholder="Confirm your password"
                  name="confirmPassword"
                  value={confirmPassword}
                  onChange={handleConfirmPasswordMismatch}
                  className={`pl-10 ${
                    passwordMismatch
                      ? "border-red-500 focus-visible:ring-transparent"
                      : ""
                  }`}
                />
                <EyeButton visible={visible} setVisible={setVisible} />
              </div>
            </div>

            <Button
              type="submit"
              id="resetPassword"
              name="resetPassword"
              className="w-full"
            >
              {loading ? <Loader /> : "Reset Password"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
