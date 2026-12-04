from sqlalchemy import JSON, String
from sqlalchemy.orm import Mapped, mapped_column

from app.db.session import Base


class UserPreference(Base):
  """사용자별 설정(필터, 즐겨찾는 뷰 등)을 저장하는 테이블"""

  __tablename__ = "user_preferences"

  user_id: Mapped[str] = mapped_column(String, primary_key=True)
  data: Mapped[dict] = mapped_column(JSON, default=dict)
