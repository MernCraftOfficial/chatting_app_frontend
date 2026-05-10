"use client";

import { useState } from "react";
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
import { Lock, User } from "lucide-react";
import Link from "next/link";
import { userSignin } from "@/api-calls/userApiCalls";
import { useRouter } from "next/navigation";
import { BackDrop, EyeButton, Loader } from "@/components/common";
import { useQuery } from "@/contexts/queryContext";
import { useUser } from "@/contexts/userContext";

export default function Signin() {
  const { fullPageLoading, mandatoryCall } = useQuery();
  const { setUser } = useUser();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (fullPageLoading) {
      return false;
    }

    const response = await mandatoryCall(() => userSignin({ email, password }));
    if (response?.success) {
      setUser(response.data);
      router.replace("/dashboard");
    } else if (response?.statusCode == 403) {
      router.replace("verify-account");
    }
  };

  return (
    <>
      <div className="flex flex-col h-[inherit] items-center justify-center p-4 ">
        <Card className="w-full md:min-w-[425px]">
          <CardHeader>
            <CardTitle className="text-2xl">Sign in</CardTitle>
            <CardDescription>
              Enter your credentials to access your account
            </CardDescription>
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

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    size={20}
                  />
                  <Input
                    id="password"
                    type={visible ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10"
                    required={true}
                  />
                  <EyeButton visible={visible} setVisible={setVisible} />
                </div>
              </div>
              <Button type="submit" className="w-full">
                {fullPageLoading ? <Loader /> : "Sign in"}
              </Button>

              <div className="text-center text-sm text-gray-600">
                <span>Don&apos;t have an account?</span>
                &nbsp;
                <Link
                  href="/auth/signup"
                  className="hover:underline text-primary"
                >
                  create one
                </Link>
              </div>

              <div className="text-center text-sm text-gray-600">
                <Link href="/auth/forgot-password" className="hover:underline">
                  Forgot Password?
                </Link>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
