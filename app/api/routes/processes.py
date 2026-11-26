from fastapi import APIRouter, Request
from fastapi.responses import HTMLResponse
from fastapi.templating import Jinja2Templates

from fastapi import APIRouter, HTTPException, Request
from fastapi.responses import HTMLResponse

from app.services.processes.process_monitor import (
    get_process_list,
)

from app.services.processes.process_control import (
    terminate_process,
)

router = APIRouter()

templates = Jinja2Templates(directory="app/templates")


@router.get("/processes", response_class=HTMLResponse)
def processes_page(request: Request):
    return templates.TemplateResponse(
        request=request,
        name="processes.html",
        context={},
    )


@router.get("/api/processes")
def process_list():
    return get_process_list()


@router.post("/api/processes/{pid}/terminate")
def terminate_process_endpoint(pid: int):
    try:
        return terminate_process(pid)

    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error),
        )

    except PermissionError as error:
        raise HTTPException(
            status_code=403,
            detail=str(error),
        )