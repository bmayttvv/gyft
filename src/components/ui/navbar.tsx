"use client";
import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useState } from "react";

export default function Navbar() {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 flex items-center justify-between p-4 bg-black/40 backdrop-blur-sm rounded-full border border-[#535353] shadow-lg z-50 min-w-[600px]">
      <Link href="/" className="text-xl font-bold text-white px-4">
        Gyft
      </Link>
      <div className="flex items-center space-x-8 px-4">
        <Link href="/dashboard" className="transition-colors hover:text-white">
          Home
        </Link>
        <Link href="/gyfts" className="transition-colors hover:text-white">
          Gyfts
        </Link>
        <DropdownMenu>
          <DropdownMenuTrigger className="border border-[#535353] px-4 py-1.5 rounded-full text-white hover:bg-white hover:text-black transition-colors">
            John Doe
          </DropdownMenuTrigger>
          <DropdownMenuContent className="bg-black border border-[#535353] text-white">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={() => setIsSettingsOpen(true)}
              className="cursor-pointer hover:text-black hover:bg-white"
            >
              Settings
            </DropdownMenuItem>
            <DropdownMenuItem className="cursor-pointer hover:text-black hover:bg-white">
              Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <Dialog open={isSettingsOpen} onOpenChange={setIsSettingsOpen}>
          <DialogContent className="bg-black border border-[#535353] text-white">
            <DialogHeader>
              <DialogTitle>Settings</DialogTitle>
              <DialogDescription>
                Manage your account settings and preferences.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <h3 className="text-sm font-medium">Profile</h3>
                <p className="text-sm text-gray-400">
                  Update your photo and personal details here.
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="text-sm font-medium">Notifications</h3>
                <p className="text-sm text-gray-400">
                  Choose what updates you want to receive.
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="text-sm font-medium">Privacy</h3>
                <p className="text-sm text-gray-400">
                  Manage your privacy settings and data.
                </p>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </nav>
  );
}
