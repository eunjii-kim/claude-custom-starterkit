# 컴포넌트 구조

이 스타터킷은 shadcn/ui의 "레지스트리에서 소스를 프로젝트로 복사해 소유한다"는 철학에 맞춰
컴포넌트를 4개 계층으로 나눈다.

```
src/components/
├── ui/         Layer 0 — shadcn CLI 산출물
├── form/       Layer 1A — react-hook-form + Field 어댑터
├── patterns/   Layer 1B — ui/*를 조합한 재사용 UI 패턴
└── layout/     Layer 2 — AppShell 등 레이아웃 셸
```

## Layer 0 — `ui/*`

`npx shadcn@latest add <name>`으로만 추가/갱신한다. **이 폴더에 새 컴포넌트를 직접 작성하지 않는다.**
커스터마이징이 필요하면 CLI로 받은 뒤 diff 형태로 수정한다.

이 프로젝트의 shadcn 스타일은 `base-nova`이며, Radix UI가 아니라 **Base UI**(`@base-ui/react`)를
프리미티브로 사용한다. 웹에 흔한 Radix 기반 shadcn 예제를 그대로 베끼면 API가 다르므로 동작하지
않는다 (`asChild` 대신 `render` prop, `data-checked`/`data-state` 등 Base UI 고유 속성 사용). 새
컴포넌트를 만들기 전 실제 설치된 `ui/*.tsx` 소스를 먼저 확인할 것.

## Layer 1A — `form/*`

`react-hook-form`의 `Controller`와 `ui/field.tsx`(Base UI Field 프리미티브 기반)를 연결하는 얇은
어댑터. `zod` + `@hookform/resolvers`와 함께 쓴다.

```tsx
<TextField control={form.control} name="title" label="제목" />
```

아주 단순한 폼(검색창 하나 등)은 이 어댑터 없이 `ui/field.tsx`의 `Field`/`FieldLabel`을 바로 써도 된다 — 과도한 추상화를 피한다.

## Layer 1B — `patterns/*`

`ui/*` 여러 개를 조합한 재사용 UI 패턴. `data-table`, `page-header`, `empty-state`,
`confirm-dialog`(+`hooks/use-confirm.ts`) 등. 새 화면에서 반복되는 조합을 발견하면 여기에 추가한다.

## Layer 2 — `layout/*`

`AppShell`(사이드바+상단바)과 그 하위 조각들. 사이드바 메뉴 구성은 코드가 아니라
`src/config/nav.ts` 데이터로 분리되어 있다 — **다른 프로젝트에서 이 스타터킷을 재사용할 때는
`layout/*`를 고치지 말고 `config/nav.ts`만 교체**하면 된다.

## 새 컴포넌트를 어디에 둘지 판단하는 기준

1. shadcn 레지스트리에 있는 원시 컴포넌트인가? → `npx shadcn add`로 `ui/`에 설치
2. 폼 입력값을 다루는가? → `form/`
3. 특정 페이지에 종속되지 않고 여러 화면에서 재사용될 UI 조합인가? → `patterns/`
4. 앱 전체 레이아웃/내비게이션의 일부인가? → `layout/`
5. 위 어디에도 해당하지 않고 한 페이지에서만 쓰이는가? → 해당 라우트 폴더에 로컬 컴포넌트로 둔다
