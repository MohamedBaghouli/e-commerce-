from datetime import datetime, timezone

from fastapi import APIRouter, Depends

from app.core.dependencies import require_admin
from app.models.order import Order
from app.models.product import Product
from app.models.user import User
from app.models.activity_log import ActivityLog

router = APIRouter(prefix="/admin/dashboard", tags=["Admin – Dashboard"])


@router.get("", dependencies=[Depends(require_admin)])
async def get_dashboard():
    # Total sales
    orders = await Order.find(Order.status != "cancelled").to_list()
    total_sales = sum(o.total for o in orders)
    total_orders = len(orders)

    # New customers (last 30 days)
    thirty_days_ago = datetime(2026, 3, 5, tzinfo=timezone.utc)
    new_customers = await User.find(
        User.role == "client",
        User.created_at >= thirty_days_ago,
    ).count()

    total_customers = await User.find(User.role == "client").count()

    # Products stats
    total_products = await Product.find_all().count()
    low_stock = await Product.find(Product.status == "low_stock").count()
    out_of_stock = 0
    products = await Product.find_all().to_list()
    for p in products:
        for v in p.variants:
            if isinstance(v, dict) and v.get("stock", 1) == 0:
                out_of_stock += 1
                break

    # Recent orders
    recent_orders = (
        await Order.find_all().sort("-created_at").limit(10).to_list()
    )

    # Recent activity logs
    recent_logs = (
        await ActivityLog.find_all().sort("-created_at").limit(10).to_list()
    )

    return {
        "kpis": {
            "total_sales": round(total_sales, 2),
            "total_orders": total_orders,
            "new_customers": new_customers,
            "total_customers": total_customers,
            "total_products": total_products,
            "low_stock_alerts": low_stock,
            "out_of_stock": out_of_stock,
        },
        "recent_orders": [
            {
                "id": str(o.id),
                "order_number": o.order_number,
                "user_id": o.user_id,
                "total": o.total,
                "status": o.status,
                "created_at": o.created_at.isoformat(),
            }
            for o in recent_orders
        ],
        "activity_logs": [
            {
                "id": str(l.id),
                "event_type": l.event_type,
                "description": l.description,
                "severity": l.severity,
                "created_at": l.created_at.isoformat(),
            }
            for l in recent_logs
        ],
    }
