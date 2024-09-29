import { Button } from "../ui/button";
import { UserAvatar } from "./userMenu";
import {
  Phone,
  Github,
  LifeBuoy,
  Trash2,
  Eraser,
  Video,
  User,
  ChevronLeft,
  EllipsisVertical,
} from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function ChatArea() {
  return (
    <>
      <MenuBar />
      <section>MenuBar</section>
    </>
  );
}

function MenuBar() {
  return (
    <ul className="flex justify-between items-center border-b border-collapse">
      <li className="flex justify-center items-center">
        <Button
          variant={"ghost"}
          size={"sm"}
          className="px-1 group hover:bg-transparent"
        >
          <ChevronLeft className="opacity-50 group-hover:opacity-100" />
        </Button>
        <UserAvatar
          className="w-[32px] h-[32px] cursor-pointer"
          userName={true}
          userEmail={true}
        />
      </li>
      <li>
        <MoreOptions />
      </li>
    </ul>
  );
}

export function MoreOptions() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant={"ghost"}
          size={"sm"}
          className="group hover:bg-transparent"
        >
          <EllipsisVertical className="opacity-50 group-hover:opacity-100" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>User Actions</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem>
            <User className="mr-2 h-4 w-4" />
            <span>Profile</span>
            <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Phone className="mr-2 h-4 w-4" />
            <span>Call</span>
            <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Video className="mr-2 h-4 w-4" />
            <span>Video Call</span>
            <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup></DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <Github className="mr-2 h-4 w-4" />
          <span>GitHub</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <LifeBuoy className="mr-2 h-4 w-4" />
          <span>Support</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Eraser className="mr-2 h-4 w-4" />
          <span>Clear Chats</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <Trash2 className="mr-2 h-4 w-4" />
          <span>Remove</span>
          <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
