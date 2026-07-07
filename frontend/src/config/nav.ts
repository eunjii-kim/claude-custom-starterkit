import type { LucideIcon } from "lucide-react";
import { LayoutDashboard, Settings } from "lucide-react";

export type NavItem = {
  title: string;
  url: string;
  icon: LucideIcon;
};

export type NavGroup = {
  label: string;
  items: NavItem[];
};

/**
 * 사이드바 메뉴 구성. 새 프로젝트에서 스타터킷을 재사용할 때는
 * app-sidebar.tsx를 고치지 말고 이 파일만 프로젝트에 맞게 교체하면 된다.
 */
export const navGroups: NavGroup[] = [
  {
    label: "메인",
    items: [{ title: "대시보드", url: "/dashboard", icon: LayoutDashboard }],
  },
  {
    label: "설정",
    items: [{ title: "환경설정", url: "/settings", icon: Settings }],
  },
];
