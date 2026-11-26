from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles

from app.api.routes import system

from fastapi import Request
from fastapi.responses import HTMLResponse
from fastapi.templating import Jinja2Templates

from app.api.routes import processes

from app.api.routes import services
templates = Jinja2Templates(directory="app/templates")


app = FastAPI(
    title="LinuxScope",
    description="Lightweight Linux system monitoring",
    version="0.1.0",
)

@app.get("/", response_class=HTMLResponse)
def dashboard(request: Request):
    return templates.TemplateResponse(
        request=request,
        name="index.html",
        context={},
    )

app.include_router(
    services.router,
    tags=["Service Monitoring"],
)

app.include_router(
    processes.router,
    tags=["Process Monitoring"],
)


# Serve frontend assets.
app.mount(
    "/static",
    StaticFiles(directory="app/static"),
    name="static",
)

# Register API routes.
app.include_router(
    system.router,
    prefix="/api/system",
    tags=["System Monitoring"],
)


@app.get("/api/health")
def health_check():
    return {
        "status": "ok",
        "application": "LinuxScope",
    }

