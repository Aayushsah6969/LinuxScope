from fastapi import APIRouter

from app.services.monitoring.system_metrics import (
    get_system_metrics,
)


router = APIRouter()


@router.get("/")
def system_metrics():
    return get_system_metrics()