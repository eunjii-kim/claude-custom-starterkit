from sqlalchemy import create_engine
from sqlalchemy.orm import DeclarativeBase, sessionmaker

from app.core.config import get_settings

settings = get_settings()

engine = create_engine(settings.database_url, pool_pre_ping=True)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)


class Base(DeclarativeBase):
  """모든 ORM 모델의 베이스 클래스"""


def get_db():
  """요청 단위 DB 세션을 생성하고 종료 시 닫아주는 FastAPI 의존성"""
  db = SessionLocal()
  try:
    yield db
  finally:
    db.close()
