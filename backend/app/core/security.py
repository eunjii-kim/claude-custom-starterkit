from fastapi import Header, HTTPException, status


def get_current_user_id(x_user_id: str = Header(..., alias="X-User-Id")) -> str:
  """
  현재 로그인한 사용자의 ID를 반환하는 인증 의존성.

  지금은 헤더를 그대로 신뢰하는 임시 구현이다. 실제 배포 전에는
  사내 SSO(OIDC, authlib) 또는 fastapi-users 기반 인증으로 교체해야 한다.
  (자세한 내용은 EXPLAIN.md 참고)
  """
  if not x_user_id:
    raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="인증되지 않은 요청입니다")
  return x_user_id
