/**
 * GoogleButton — renders an official-styled "Sign in with Google" button
 * powered by @react-oauth/google GoogleLogin component.
 *
 * Usage:
 *   <GoogleButton onSuccess={onCredential} onError={onError} />
 *   <GoogleButton mode="redirect" redirectUri="/api/auth/google/callback" />
 */

"use client";

import { useState, useRef, useEffect, FC, ReactNode } from "react";
import {
  GoogleLogin,
  CredentialResponse,
  GoogleOAuthProvider,
} from "@react-oauth/google";
import { Loader } from "./common";
import { useTheme } from "next-themes";

export interface GoogleButtonProps {
  /** Called when Google returns a valid ID token */
  onSuccess?: (credentialResponse: CredentialResponse) => void | Promise<void>;
  /** Called when the user closes the popup or an error occurs */
  onError?: (error: string) => void;
  /** Button / wrapper text */
  children?: ReactNode;
  /** Alternative: redirect-based flow instead of popup */
  redirectUri?: string;
  /** Disabled state */
  disabled?: boolean;
  /**
   * Extra CSS class for the outer container / the clickable area.
   * The button itself uses the official Google white style.
   */
  className?: string;
}

const GoogleButtonInner: FC<GoogleButtonProps> = ({
  onSuccess,
  onError,
  children,
  redirectUri,
  disabled = false,
  className = "",
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const executed = useRef(false);
  const { theme } = useTheme();

  const handleCredentialResponse = async (
    credentialResponse: CredentialResponse,
  ) => {
    if (executed.current) return;
    executed.current = true;
    setIsLoading(true);
    try {
      if (onSuccess) await onSuccess(credentialResponse);
    } catch (e) {
      onError?.(e instanceof Error ? e.message : "Unknown error");
    } finally {
      setIsLoading(false);
    }
  };

  const handleError = () => {
    if (!executed.current) {
      executed.current = true;
      onError?.("Google sign-in failed — user cancelled or an error occurred.");
      executed.current = false;
    }
  };

  // Restore ability to trigger again after a brief cooldown
  useEffect(() => {
    const id = setTimeout(() => {
      executed.current = false;
    }, 500);
    return () => clearTimeout(id);
  }, [isLoading]);

  // When redirectUri is provided (server-side flow), render a plain link that
  // hits the Google OAuth consent screen URL generated server-side.
  if (redirectUri) {
    // eslint-disable-next-line @next/next/no-document-ssr
    const origin = typeof window !== "undefined" ? window.location.origin : "";
    const encodedUri = encodeURIComponent(`${origin}${redirectUri}`);
    const oauthUrl = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID}&redirect_uri=${encodedUri}&response_type=code&scope=openid%20email%20profile`;
    return (
      <a href={oauthUrl} className={className}>
        {children ?? "Sign in with Google"}
      </a>
    );
  }

  return (
    <div className={`google-btn-wrapper ${className}`}>
      {isLoading && <Loader size={20} />}
      <GoogleLogin
        onSuccess={handleCredentialResponse}
        onError={handleError}
        theme="filled_black"
        size="large"
        width="100%"
        shape="circle"
        text="signup_with"
        type="standard"
        login_hint="Login using your google account"
        // locale="en"
        // disabled={disabled || isLoading}
        useOneTap={false}
        context="signup"
        ux_mode="popup"
        itp_support={true}
      />
    </div>
  );
};

/**
 * Wrapper that automatically injects the Google OAuth Provider into the tree
 * so the parent does not have to wrap with <GoogleOAuthProvider>.
 */
const GoogleButton: FC<GoogleButtonProps> = (props) => {
  const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID ?? "";

  if (!clientId) {
    console.warn(
      "[GoogleButton] NEXT_PUBLIC_GOOGLE_CLIENT_ID is not set — rendering a disabled fallback.",
    );
    return (
      <button
        type="button"
        disabled
        className="w-full flex items-center justify-center gap-3 bg-background text-foreground border border-border rounded-md px-4 py-2.5 text-sm font-medium opacity-50 cursor-not-allowed"
      >
        {/* <svg width="18" height="18" viewBox="0 0 24 24">
          <path
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
            fill="#000000"
          />
          <path
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            fill="#000000"
          />
          <path
            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            fill="#000000"
          />
          <path
            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            fill="#000000"
          />
        </svg> */}
        Sign up with Google
      </button>
    );
  }

  return (
    <GoogleOAuthProvider clientId={clientId}>
      <GoogleButtonInner {...props} />
    </GoogleOAuthProvider>
  );
};

export default GoogleButton;
