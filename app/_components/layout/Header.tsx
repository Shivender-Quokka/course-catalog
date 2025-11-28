import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Menu } from "lucide-react";
import Link from "next/link";

export default function Header() {
  return (
    <header className="flex flex-wrap justify-between gap-4 border-b p-6">
      <h1 className="text-xl font-bold">Course Catalog</h1>

      <nav>
        <DropdownMenu>
          <DropdownMenuTrigger aria-label="Navigation menu">
            <Menu />
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem asChild>
              <Link href={"/"}>Home</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href={"/my-bookmarks"}>My Bookmarks</Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </nav>
    </header>
  );
}
