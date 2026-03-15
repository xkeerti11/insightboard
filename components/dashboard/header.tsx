"use client";

import { Bell, Search, Menu } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Dropdown, DropdownItem } from "@/components/ui/dropdown";
import { useAppStore } from "@/lib/store";
import { cn } from "@/lib/utils";

interface HeaderProps {
  title: string;
}

export function Header({ title }: HeaderProps) {
  const { sidebarOpen, notifications, markAsRead, clearAll } = useAppStore();
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <header
      className={cn(
        "fixed right-0 top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-3 sm:px-6 transition-all duration-300 left-0 lg:left-60",
        sidebarOpen && "lg:left-60"
      )}
    >
      <h1 className="text-lg sm:text-xl font-semibold text-slate-900 truncate">{title}</h1>

      <div className="flex items-center gap-2 sm:gap-4">
        {/* Search */}
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input
            placeholder="Search..."
            className="w-48 sm:w-64 pl-9"
          />
        </div>

        {/* Notifications */}
        <Dropdown
          trigger={
            <button className="relative rounded-lg p-2 text-slate-500 hover:bg-slate-100">
              <Bell className="h-5 w-5" />
              {unreadCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                  {unreadCount}
                </span>
              )}
            </button>
          }
        >
          <div className="w-72 sm:w-80">
            <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
              <h3 className="font-semibold text-slate-900">Notifications</h3>
              <button onClick={clearAll} className="text-xs text-indigo-500 hover:underline">
                Mark all read
              </button>
            </div>
            <div className="max-h-64 overflow-y-auto">
              {notifications.map((notification) => (
                <button
                  key={notification.id}
                  onClick={() => markAsRead(notification.id)}
                  className={cn(
                    "flex w-full flex-col gap-1 px-4 py-3 text-left hover:bg-slate-50",
                    !notification.read && "bg-indigo-50/50"
                  )}
                >
                  <p className="text-sm font-medium text-slate-900">{notification.title}</p>
                  <p className="text-xs text-slate-500">{notification.message}</p>
                </button>
              ))}
            </div>
          </div>
        </Dropdown>

        {/* User Menu */}
        <Dropdown
          trigger={
            <button className="flex items-center gap-2 rounded-lg p-1.5 hover:bg-slate-100">
              <Avatar name="Keerti Singh" size="sm" />
            </button>
          }
        >
          <div className="px-3 py-2 border-b border-slate-100">
            <p className="text-sm font-medium text-slate-900">Keerti Singh</p>
            <p className="text-xs text-slate-500">keerti@kutxagency.com</p>
          </div>
          <DropdownItem>Profile</DropdownItem>
          <DropdownItem>Settings</DropdownItem>
          <DropdownItem className="text-red-600 hover:bg-red-50">Sign Out</DropdownItem>
        </Dropdown>
      </div>
    </header>
  );
}
