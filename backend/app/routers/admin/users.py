from datetime import datetime, timezone

from fastapi import APIRouter, Depends, HTTPException, Query
from typing import Optional

from app.core.dependencies import require_admin
from app.models.user import User
from app.models.order import Order, StatusEntry
from app.models.activity_log import ActivityLog
from app.schemas.user import AdminUserUpdate, UserOut
from app.schemas.order import OrderStatusUpdate, OrderOut

router = APIRouter(prefix="/admin", tags=["Admin – Users & Orders"])


# ─── Users ───────────────────────────────────────────────
@router.get("/users", dependencies=[Depends(require_admin)])
async def list_users(
    role: Optional[str] = None,
    page: int = Query(1, ge=1),
    per_page: int = Query(25, ge=1, le=100),
):
    query = {}
    if role:
        query["role"] = role
    find_q = User.find(query) if query else User.find_all()
    total = await find_q.count()
    users = await find_q.sort("-created_at").skip((page - 1) * per_page).limit(per_page).to_list()
    return {
        "total": total,
        "page": page,
        "users": [
            UserOut(
                id=str(u.id),
                email=u.email,
                role=u.role,
                first_name=u.first_name,
                last_name=u.last_name,
                avatar=u.avatar,
                is_active=u.is_active,
            ).model_dump()
            for u in users
        ],
    }


@router.patch("/users/{user_id}", dependencies=[Depends(require_admin)])
async def admin_update_user(user_id: str, body: AdminUserUpdate):
    user = await User.get(user_id)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    update_data = body.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(user, field, value)
    await user.save()
    return {"detail": "User updated"}


# ─── Orders ──────────────────────────────────────────────
@router.get("/orders", dependencies=[Depends(require_admin)])
async def list_all_orders(
    status: Optional[str] = None,
    page: int = Query(1, ge=1),
    per_page: int = Query(25, ge=1, le=100),
):
    query = {}
    if status:
        query["status"] = status
    find_q = Order.find(query) if query else Order.find_all()
    total = await find_q.count()
    orders = await find_q.sort("-created_at").skip((page - 1) * per_page).limit(per_page).to_list()
    return {
        "total": total,
        "page": page,
        "orders": [
            {
                "id": str(o.id),
                "order_number": o.order_number,
                "user_id": o.user_id,
                "total": o.total,
                "status": o.status,
                "items_count": len(o.items),
                "created_at": o.created_at.isoformat(),
            }
            for o in orders
        ],
    }


@router.patch("/orders/{order_id}", dependencies=[Depends(require_admin)])
async def update_order_status(
    order_id: str,
    body: OrderStatusUpdate,
    admin: User = Depends(require_admin),
):
    order = await Order.get(order_id)
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")

    order.status = body.status
    order.status_history.append(
        StatusEntry(
            status=body.status,
            timestamp=datetime.now(timezone.utc),
            note=body.note,
        )
    )
    await order.save()

    # Log activity
    log = ActivityLog(
        event_type="order_status_update",
        description=f"Order #{order.order_number} → {body.status}",
        related_id=str(order.id),
        severity="info",
        admin_id=str(admin.id),
    )
    await log.insert()

    return {"detail": f"Order status updated to {body.status}"}


# ─── Activity Logs ───────────────────────────────────────
@router.get("/logs", dependencies=[Depends(require_admin)])
async def list_logs(
    page: int = Query(1, ge=1),
    per_page: int = Query(50, ge=1, le=200),
):
    find_q = ActivityLog.find_all()
    total = await find_q.count()
    logs = await find_q.sort("-created_at").skip((page - 1) * per_page).limit(per_page).to_list()
    return {
        "total": total,
        "logs": [
            {
                "id": str(l.id),
                "event_type": l.event_type,
                "description": l.description,
                "severity": l.severity,
                "created_at": l.created_at.isoformat(),
            }
            for l in logs
        ],
    }
