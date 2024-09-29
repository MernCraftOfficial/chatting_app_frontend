import { ThemeToggleButton } from "./themeProvider";
import { UChatIcon } from "./chatboard/uchatIcon";
import { UserMenu } from "./chatboard/userMenu";

export function NavBar() {
  return (
    <nav className="h-[56px] gap-2 px-3 pb-0 fixed top-0 w-full flex items-center">
      <ul className="flex justify-between items-center w-[inherit]">
        <li className="flex justify-center items-center">
          <UChatIcon />
        </li>
        <li className="flex justify-center items-center gap-2">
          <ThemeToggleButton />
          <UserMenu />
        </li>
      </ul>
    </nav>
  );
}
