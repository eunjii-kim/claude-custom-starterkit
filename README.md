# 업무 자동화 스타터킷

사내 업무 자동화(데이터 조회 대시보드, 엑셀/파일 가공, 정기 스케줄링)를 위한 재사용 가능한 스타터킷입니다.

- **Frontend**: Next.js(App Router, TypeScript) + shadcn/ui(Base UI 기반) + Tailwind + TanStack Query/Table + Recharts
- **Frontend 폼/유틸**: react-hook-form + zod, next-themes(다크모드), sonner(토스트), react-dropzone, cmdk(커맨드 팔레트)
- **Backend**: FastAPI + SQLAlchemy + Pydantic
- **DB**: PostgreSQL
- **데이터 가공**: polars, pandas, openpyxl
- **스케줄링**: APScheduler (필요 시 Celery+Redis로 확장)

기술 스택 선택 배경은 [EXPLAIN.md](./EXPLAIN.md)를, 프론트엔드 컴포넌트 계층 구조는
[frontend/src/components/README.md](./frontend/src/components/README.md)를 참고하세요.

## 로컬 개발 환경 (Docker 사용)

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
docker compose up --build
```

- Frontend: http://localhost:3000/dashboard (사이드바+상단바 AppShell, StatCard/DataTable 예시)
- Frontend: http://localhost:3000/settings (react-hook-form+zod 폼 어댑터 예시)
- Backend API 문서: http://localhost:8000/docs

> 이 환경에는 Docker가 설치되어 있지 않아 아래 "Docker 없이 로컬 실행" 방법으로 대신 검증했습니다. Docker Desktop 설치 후에는 위 명령으로 동일하게 실행할 수 있습니다.

## Docker 없이 로컬 실행

### Backend

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env   # DATABASE_URL을 로컬 PostgreSQL에 맞게 수정
uvicorn app.main:app --reload
```

> 현재 환경의 시스템 Python은 3.9입니다. 3.11 이상 설치를 권장합니다(pyenv 또는 Homebrew 활용).

### Frontend

```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```

## 폴더 구조

```
backend/    FastAPI 백엔드
frontend/   Next.js 프론트엔드
docker-compose.yml   로컬/사내 서버 공용 오케스트레이션
```

## 사내 서버 배포

`docker-compose.yml`을 사내 서버에 그대로 재사용하고, 앞단에 nginx 등 리버스 프록시를 추가하는 것을 권장합니다.

## 다음에 할 일

- 사내 SSO(OIDC) 또는 `fastapi-users`로 실제 로그인 기능 연동 (`backend/app/core/security.py`의 임시 구현 교체)
- 실제 데이터 모델/엔드포인트로 `backend/app/models`, `backend/app/api/routes` 확장
- Alembic으로 DB 마이그레이션 관리 시작
