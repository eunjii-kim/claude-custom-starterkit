"use client";

import { usePathname } from "next/navigation";
import { Fragment } from "react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { navGroups } from "@/config/nav";

const flatNavItems = navGroups.flatMap((group) => group.items);

/** 현재 경로를 config/nav.ts와 매칭해 자동으로 생성되는 브레드크럼 */
export function PageBreadcrumb() {
  const pathname = usePathname();
  const current = flatNavItems.find((item) => pathname.startsWith(item.url));

  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink render={<a href="/dashboard">홈</a>} />
        </BreadcrumbItem>
        {current && (
          <Fragment>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{current.title}</BreadcrumbPage>
            </BreadcrumbItem>
          </Fragment>
        )}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
