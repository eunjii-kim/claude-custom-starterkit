from typing import Any, Dict

from pydantic import BaseModel


class UserPreferenceUpdate(BaseModel):
  """개인 설정 저장 요청 바디"""

  data: Dict[str, Any]


class UserPreferenceRead(BaseModel):
  """개인 설정 조회 응답"""

  user_id: str
  data: Dict[str, Any]

  model_config = {"from_attributes": True}
