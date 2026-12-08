import { Link } from "@tanstack/react-router"

import { NAV_GROUPS } from "@/configs/navigation.ts"
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar"

import { NavMain } from "./nav-main.tsx"

export function AppSidebar() {
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="border-b border-sidebar-border/60 pb-2.5 group-data-[collapsible=icon]:border-none group-data-[collapsible=icon]:pb-0">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              size="lg"
              className="h-11 rounded-xl transition-colors hover:bg-sidebar-accent/50"
              render={
                <Link to="/">
                  <img
                    src="/icon-192.png"
                    alt=""
                    className="size-8 shrink-0 object-contain"
                    draggable={false}
                  />
                  <div className="grid flex-1 text-left leading-tight">
                    <span className="truncate text-sm font-semibold tracking-tight text-sidebar-foreground">
                      Ennie
                    </span>
                    <span className="truncate text-[11px] font-medium text-muted-foreground/80">
                      Bảng quản trị
                    </span>
                  </div>
                </Link>
              }
            />
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent className="py-2">
        <NavMain groups={NAV_GROUPS} />
      </SidebarContent>

      <SidebarRail />
    </Sidebar>
  )
}
