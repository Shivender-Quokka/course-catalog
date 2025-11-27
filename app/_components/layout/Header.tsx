import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Menu } from "lucide-react";
import Link from "next/link";

export default function Header() {
  return (
    <header className="flex flex-wrap justify-between gap-4 border-b p-6">
      <h1 className="text-xl font-bold">Course Catalog</h1>

      <DropdownMenu>
        <DropdownMenuTrigger aria-label="Navigation menu">
          <Menu />
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuLabel>Pages</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild>
            <Link href={"/"}>Home</Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href={"/my-bookmarks"}>My Bookmarks</Link>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
