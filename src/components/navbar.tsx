"use client";
import { useUser } from "@/custom-hooks/useUser";
import { ThemeToggleButton } from "./themeProvider";
import { UChatIcon } from "./uchatIcon";
import { UserMenu } from "./userMenu";
import Link from "next/link";
import { Button } from "./ui/button";
import { useQuery } from "@/custom-hooks/useQuery";
import { Skeleton } from "./ui/skeleton";

export function NavBar({ signinButton = true }: { signinButton?: boolean }) {
  const { user } = useUser();
  const { loading } = useQuery();
  return (
    <nav className="h-[56px] gap-2 px-3 pb-0 sticky top-0 w-full flex items-center bg-background z-50">
      <ul className="flex justify-between items-center w-[inherit]">
        <li className="flex justify-center items-center">
          <UChatIcon />
        </li>
        <li className="flex justify-center items-center gap-2">
          <ThemeToggleButton />
          {user && <UserMenu />}
          {!user && loading && (
            <Skeleton className="h-[42px] w-[42px] rounded-full" />
          )}
          {!user && !loading && signinButton && (
            <Link href="/auth/signin">
              <Button>Sign in</Button>
            </Link>
          )}
        </li>
      </ul>
    </nav>
  );
}
