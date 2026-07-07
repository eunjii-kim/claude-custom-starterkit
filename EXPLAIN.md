# 파일 구조 및 연결 관계 설명

이 문서는 스타터킷의 각 파일이 어떻게 연결되어 동작하는지 설명합니다.

## 전체 흐름

```
[사용자] → frontend(Next.js, :3000) → backend(FastAPI, :8000) → PostgreSQL(:5432)
```

프론트엔드와 백엔드는 별도 프로세스로 실행되며, 프론트엔드는 `NEXT_PUBLIC_API_URL` 환경 변수로 백엔드 주소를 알고 REST API(JSON)로 통신합니다.

## backend/ (FastAPI)

```
backend/app/main.py                  앱 진입점. CORS 설정 후 api_router를 /api 하위에 연결
backend/app/api/routes/__init__.py   개별 라우터(health, preferences 등)를 모아 api_router로 export
backend/app/api/routes/health.py     헬스체크 엔드포인트 (GET /api/health)
backend/app/api/routes/preferences.py 사용자별 설정 조회/저장 엔드포인트 (GET, PUT /api/preferences)
backend/app/core/config.py           .env를 읽어들이는 Settings 클래스 (DB 주소, CORS, SSO 설정 등)
backend/app/core/security.py         현재 로그인 사용자를 판별하는 인증 의존성 (지금은 헤더 기반 임시 구현)
backend/app/db/session.py            SQLAlchemy 엔진/세션 생성, Base 클래스, get_db 의존성
backend/app/models/user_preference.py  DB 테이블 정의 (user_preferences)
backend/app/schemas/user_preference.py Pydantic 요청/응답 스키마
```

**연결 순서**: `main.py`가 `api/routes`를 등록 → 각 라우터는 `core/security.py`(누가 요청했는지)와 `db/session.py`(DB 접근)를 의존성으로 사용 → `models/`의 ORM 클래스를 통해 실제 DB row를 읽고 씀 → `schemas/`로 정의된 형태로 응답.

`core/config.py`의 `Settings`는 `.env` 파일을 읽어 앱 전역에서 `get_settings()`로 공유됩니다.

## frontend/ (Next.js)

```
frontend/src/app/layout.tsx      루트 레이아웃. Providers로 전체 페이지를 감쌈
frontend/src/app/providers.tsx   TanStack Query의 QueryClientProvider ('use client' 필요 — React Context는 서버 컴포넌트에서 직접 못 씀)
frontend/src/app/dashboard/page.tsx  예시 대시보드 페이지. apiFetch로 백엔드 /api/health 조회, TanStack Table로 예시 데이터 렌더링
frontend/src/app/dashboard/columns.tsx  대시보드 테이블의 컬럼 정의 (실제 데이터 스키마에 맞게 교체)
frontend/src/lib/api-client.ts   백엔드 호출용 공용 fetch 래퍼 (NEXT_PUBLIC_API_URL 사용)
frontend/src/lib/logger.ts       pino 기반 로거 (console.log 대체)
frontend/src/components/ui/*     shadcn/ui 컴포넌트 (button, card, table, input, badge)
```

**연결 순서**: `layout.tsx`가 모든 페이지를 `providers.tsx`로 감싸 TanStack Query를 어디서든 쓸 수 있게 함 → 각 페이지(`dashboard/page.tsx`)는 `useQuery` + `lib/api-client.ts`로 백엔드 데이터를 가져옴 → `components/ui`의 shadcn 컴포넌트로 화면을 그림.

## 루트 파일

```
docker-compose.yml   db(PostgreSQL) + backend + frontend 3개 서비스를 한 번에 띄움. 로컬 개발과 사내 서버 배포에 동일하게 사용
backend/.env.example, frontend/.env.example   실제 값이 채워질 환경 변수 템플릿. 각각 backend/.env, frontend/.env(.local)로 복사해서 사용
```

## 아직 구현되지 않은 부분 (다음 작업)

- `backend/app/core/security.py`는 실제 인증(SSO OIDC 또는 fastapi-users)이 아닌 임시 헤더 기반 구현입니다. 실제 로그인 붙일 때 이 파일만 교체하면 나머지 코드(예: `preferences.py`)는 그대로 동작합니다.
