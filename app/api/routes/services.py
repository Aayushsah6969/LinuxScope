import re

from fastapi import APIRouter, HTTPException, Request
from fastapi.responses import HTMLResponse
from fastapi.templating import Jinja2Templates

from app.services.systemd.service_monitor import (
    get_services,
    get_service_details,
    get_service_logs,
)


router = APIRouter()
templates = Jinja2Templates(directory="app/templates")


def validate_unit_name(unit: str) -> None:
    """
    Accept normal systemd service unit names only.
    """

    if not re.fullmatch(
        r"[A-Za-z0-9_.@:-]+\.service",
        unit,
    ):
        raise HTTPException(
            status_code=400,
            detail="Invalid service name.",
        )


@router.get("/services", response_class=HTMLResponse)
def services_page(request: Request):
    return templates.TemplateResponse(
        request=request,
        name="services.html",
        context={},
    )


@router.get("/api/services")
def services_list():
    try:
        return get_services()

    except RuntimeError as error:
        raise HTTPException(
            status_code=503,
            detail=str(error),
        )


@router.get("/api/services/{unit}")
def service_details(unit: str):
    validate_unit_name(unit)

    try:
        return get_service_details(unit)

    except RuntimeError as error:
        raise HTTPException(
            status_code=503,
            detail=str(error),
        )


@router.get("/api/services/{unit}/logs")
def service_logs(unit: str):
    validate_unit_name(unit)

    try:
        return {
            "service": unit,
            "logs": get_service_logs(unit),
        }

    except RuntimeError as error:
        raise HTTPException(
            status_code=503,
            detail=str(error),
        )