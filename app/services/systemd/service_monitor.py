import subprocess


def run_command(command: list[str]) -> str:
    """
    Execute a read-only system command.
    """

    result = subprocess.run(
        command,
        capture_output=True,
        text=True,
        timeout=10,
        check=False,
    )

    if result.returncode != 0:
        raise RuntimeError(
            result.stderr.strip() or "System command failed."
        )

    return result.stdout


def get_services() -> list[dict]:
    """
    Retrieve systemd services and their current states.
    """

    output = run_command([
        "systemctl",
        "list-units",
        "--type=service",
        "--all",
        "--no-legend",
        "--no-pager",
        "--plain",
    ])

    services = []

    for line in output.splitlines():
        parts = line.split(None, 4)

        if len(parts) < 4:
            continue

        unit, load, active, sub = parts[:4]

        description = parts[4] if len(parts) > 4 else ""

        services.append({
            "name": unit,
            "load": load,
            "active": active,
            "sub": sub,
            "description": description,
        })

    return services


def get_service_details(unit: str) -> dict:
    """
    Retrieve detailed information about one service.
    """

    output = run_command([
        "systemctl",
        "show",
        unit,
        "--no-pager",
        "--property=Id",
        "--property=Description",
        "--property=LoadState",
        "--property=ActiveState",
        "--property=SubState",
        "--property=UnitFileState",
        "--property=MainPID",
        "--property=ExecMainStatus",
        "--property=FragmentPath",
    ])

    details = {}

    for line in output.splitlines():
        if "=" not in line:
            continue

        key, value = line.split("=", 1)
        details[key] = value

    return details


def get_service_logs(unit: str, lines: int = 50) -> str:
    """
    Retrieve recent logs for one systemd service.
    """

    output = run_command([
        "journalctl",
        "--unit",
        unit,
        "--lines",
        str(lines),
        "--no-pager",
        "--output=short-iso",
    ])

    return output