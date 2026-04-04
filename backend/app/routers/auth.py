from datetime import datetime, timezone

from fastapi import APIRouter, HTTPException, Response, Request, status, Depends
from app.core.security import (
    hash_password,
    verify_password,
    create_access_token,
    create_refresh_token,
    decode_token,
)
from app.core.dependencies import get_current_user
from app.middleware.rate_limit import limiter
from app.models.user import User
from app.schemas.user import UserRegister, UserLogin, UserOut
from app.schemas.auth import TokenPair

router = APIRouter(prefix="/auth", tags=["Authentication"])


@router.post("/register", response_model=UserOut, status_code=201)
@limiter.limit("5/minute")
async def register(request: Request, body: UserRegister):
    existing = await User.find_one(User.email == body.email)
    if existing:
        raise HTTPException(status_code=409, detail="Email already registered")

    user = User(
        email=body.email,
        password_hash=hash_password(body.password),
        role="client",  # Always client — admin created via seed/DB only
        first_name=body.first_name,
        last_name=body.last_name,
    )
    await user.insert()
    return UserOut(
        id=str(user.id),
        email=user.email,
        role=user.role,
        first_name=user.first_name,
        last_name=user.last_name,
        avatar=user.avatar,
        is_active=user.is_active,
    )


@router.post("/login", response_model=TokenPair)
@limiter.limit("5/minute")
async def login(request: Request, response: Response, body: UserLogin):
    user = await User.find_one(User.email == body.email)
    if not user or not verify_password(body.password, user.password_hash):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    if not user.is_active:
        raise HTTPException(status_code=403, detail="Account deactivated")

    user.last_login = datetime.now(timezone.utc)
    await user.save()

    access = create_access_token(str(user.id), user.role)
    refresh = create_refresh_token(str(user.id), user.role)

    response.set_cookie(
        key="refresh_token",
        value=refresh,
        httponly=True,
        samesite="lax",
        secure=False,  # Set True in production with HTTPS
        max_age=7 * 24 * 60 * 60,
    )
    return TokenPair(access_token=access)


@router.post("/refresh", response_model=TokenPair)
@limiter.limit("10/minute")
async def refresh(request: Request, response: Response):
    token = request.cookies.get("refresh_token")
    if not token:
        raise HTTPException(status_code=401, detail="No refresh token")

    payload = decode_token(token)
    if payload is None or payload.get("type") != "refresh":
        raise HTTPException(status_code=401, detail="Invalid refresh token")

    user = await User.get(payload["sub"])
    if not user or not user.is_active:
        raise HTTPException(status_code=401, detail="User not found or inactive")

    access = create_access_token(str(user.id), user.role)
    new_refresh = create_refresh_token(str(user.id), user.role)

    response.set_cookie(
        key="refresh_token",
        value=new_refresh,
        httponly=True,
        samesite="lax",
        secure=False,
        max_age=7 * 24 * 60 * 60,
    )
    return TokenPair(access_token=access)


@router.post("/logout")
async def logout(
    response: Response, user: User = Depends(get_current_user)
):
    response.delete_cookie("refresh_token")
    return {"detail": "Logged out"}
