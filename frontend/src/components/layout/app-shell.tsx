import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { Footer } from "@/components/layout/footer";
import { Topbar } from "@/components/layout/topbar";
import { CommandPalette } from "@/components/patterns/command-palette";

/** 사이드바+상단바 조합의 기본 앱 셸. 대시보드형 페이지의 루트로 사용 */
export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <Topbar />
        <div className="flex flex-1 flex-col">{children}</div>
        <Footer />
      </SidebarInset>
      <CommandPalette />
    </SidebarProvider>
  );
}
