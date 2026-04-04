from functools import wraps
from typing import List

from fastapi import HTTPException, status


def require_role(*allowed_roles: str):
    """
    FastAPI dependency factory: raises 403 if the current user's role
    is not in the allowed list.

    Usage:
        @router.get("/admin/...", dependencies=[Depends(require_role("admin"))])
    """

    async def role_checker(current_user=None):
        if current_user is None:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Authentication required",
            )
        if current_user.role not in allowed_roles:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Insufficient permissions",
            )
        return current_user

    return role_checker
