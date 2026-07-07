from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.security import get_current_user_id
from app.db.session import get_db
from app.models.user_preference import UserPreference
from app.schemas.user_preference import UserPreferenceRead, UserPreferenceUpdate

router = APIRouter()


@router.get("/preferences", response_model=UserPreferenceRead)
def read_preferences(
  user_id: str = Depends(get_current_user_id),
  db: Session = Depends(get_db),
):
  """로그인한 사용자의 개인 설정(필터, 즐겨찾는 뷰 등)을 조회"""
  pref = db.get(UserPreference, user_id)
  if pref is None:
    pref = UserPreference(user_id=user_id, data={})
  return pref


@router.put("/preferences", response_model=UserPreferenceRead)
def update_preferences(
  payload: UserPreferenceUpdate,
  user_id: str = Depends(get_current_user_id),
  db: Session = Depends(get_db),
):
  """로그인한 사용자의 개인 설정을 저장/갱신"""
  pref = db.get(UserPreference, user_id)
  if pref is None:
    pref = UserPreference(user_id=user_id, data=payload.data)
    db.add(pref)
  else:
    pref.data = payload.data
  db.commit()
  db.refresh(pref)
  return pref
