"use client";
import { useUser } from "@/custom-hooks/useUser";
import { ThemeToggleButton } from "./themeProvider";
import { UChatIcon } from "./uchatIcon";
import { UserMenu } from "./userMenu";
import Link from "next/link";
import { Button } from "./ui/button";

export function NavBar() {
  const { user } = useUser();
  return (
    <nav className="h-[56px] gap-2 px-3 pb-0 fixed top-0 w-full flex items-center">
      <ul className="flex justify-between items-center w-[inherit]">
        <li className="flex justify-center items-center">
          <UChatIcon />
        </li>
        <li className="flex justify-center items-center gap-2">
          <ThemeToggleButton />
          {user && <UserMenu />}
          {!user && (
            <Link href="/auth/signin">
              <Button>Sign in</Button>
            </Link>
          )}
        </li>
      </ul>
    </nav>
  );
}
