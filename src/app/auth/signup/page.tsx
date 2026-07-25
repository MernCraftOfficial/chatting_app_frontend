"use client";

import { useEffect, useRef, useState } from "react";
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

import { Mail, Lock, User } from "lucide-react";
import Link from "next/link";
import { userSignup } from "@/api-calls/userApiCalls";
import { EyeButton, Loader } from "@/components/common";
import { useQuery } from "@/contexts/queryContext";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import env from "@/lib/env";
import GoogleButton from "@/components/googleButton";
import { googleAuth } from "@/api-calls/socialAuthApiCalls";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [visible, setVisible] = useState(false);
  const { loading, call } = useQuery();
  const [passwordMatch, setPasswordMatch] = useState(true);
  const router = useRouter();

  useEffect(() => {
    if (password !== confirmPassword) {
      setPasswordMatch(false);
    } else {
      setPasswordMatch(true);
    }
  }, [password, confirmPassword]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!passwordMatch) {
      toast("Form Validation", {
        description: "Password and confirm password does not match!",
      });
      return;
    }

    if (!email) {
      toast("Form Validation", {
        description: "Email is required",
      });
      return;
    }

    if (!password) {
      toast("Form Validation", {
        description: "Password is required",
      });
      return;
    }

    const response = await call(() =>
      userSignup({ username, email, password }),
    );

    if (response.success) {
      if (env.BYPASS_VERIFICATION) {
        router.replace("/dashboard");
      } else {
        router.replace("verify-account");
      }
    }
  };

  /**
   * Handle a successful Google OAuth sign-in.
   * The `credentialResponse.credential` value IS the raw Google ID token
   * (a signed JWT).  We POST it to our internal route to verify, upsert the
   * user, and set the auth session cookie.
   */
  const handleGoogleSuccess = async (credentialResponse: {
    credential?: string;
  }) => {
    const credential = credentialResponse.credential;
    if (!credential) {
      toast("Google Sign-In", {
        description: "No credential returned from Google.",
      });
      return;
    }

    try {
      const response = await call(() => googleAuth({ credential }));

      if (response?.success) {
        if (env.BYPASS_VERIFICATION) {
          router.replace("/dashboard");
        } else {
          router.replace("verify-account");
        }
      }
    } catch {
      toast("Network Error", {
        description: "Could not reach authentication server.",
      });
    }
  };

  const handleGoogleError = (err: string) => {
    toast("Google Sign-In Cancelled", { description: err });
  };

  return (
    <div className="flex h-[inherit] items-center justify-center p-4">
      <Card className="w-full md:min-w-[425px]">
        <CardHeader>
          <CardTitle className="text-2xl">Sign up</CardTitle>
          <CardDescription>
            Enter your credentials to create your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* ─── Google OAuth divider ─────────────────────────────────────── */}
            <div className="flex flex-col gap-5 justify-center items-center">
              <GoogleButton
                onSuccess={handleGoogleSuccess}
                onError={handleGoogleError}
                className="w-full"
              />
              <div className="w-full flex items-center px-1 pointer-events-none">
                <div className="h-px bg-border w-full" />
                <span className="mx-3 text-xs text-muted-foreground bg-card px-1 whitespace-nowrap">
                  or continue with email
                </span>
                <div className="h-px bg-border w-full" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <div className="relative">
                <User
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <Input
                  id="username"
                  type="text"
                  autoComplete="username"
                  placeholder="Enter your username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="pl-10"
                  autoFocus={true}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <Mail
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10"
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
                  autoComplete="new-password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10"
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
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className={`pl-10 ${
                    !passwordMatch
                      ? "border-destructive focus-visible:ring-0"
                      : ""
                  }`}
                />
                <EyeButton visible={visible} setVisible={setVisible} />
              </div>
            </div>

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? <Loader /> : "Sign up"}
            </Button>

            <div className="text-center text-sm text-gray-600">
              <span>Already have an account?</span>
              <Link
                href="/auth/signin"
                className="hover:underline text-primary"
              >
                &nbsp;Sign in
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
