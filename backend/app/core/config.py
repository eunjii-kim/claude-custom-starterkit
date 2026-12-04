from functools import lru_cache
from typing import List, Optional

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
  """환경 변수를 읽어들이는 앱 설정 클래스"""

  model_config = SettingsConfigDict(env_file=".env", extra="ignore")

  app_name: str = "automation-starterkit"
  environment: str = "local"
  database_url: str = "postgresql+psycopg://postgres:postgres@localhost:5432/starterkit"
  secret_key: str = "change-me"
  cors_origins: List[str] = ["http://localhost:3000"]

  # 사내 SSO(OIDC) 연동 시 사용. 미설정 시 SSO 로그인은 비활성화됨
  oidc_issuer: Optional[str] = None
  oidc_client_id: Optional[str] = None
  oidc_client_secret: Optional[str] = None


@lru_cache
def get_settings() -> Settings:
  """설정 인스턴스를 캐싱해서 반환"""
  return Settings()
