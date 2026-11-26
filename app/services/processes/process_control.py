import os

import psutil


PROTECTED_PIDS = {
    1,          # Linux init/systemd
    os.getpid(),
    os.getppid(),
}


def terminate_process(pid: int) -> dict:
    """
    Request graceful termination of a Linux process.
    """

    if pid <= 1:
        raise ValueError("This process cannot be terminated.")

    if pid in PROTECTED_PIDS:
        raise ValueError("This process is protected.")

    try:
        process = psutil.Process(pid)

        process_name = process.name()

        process.terminate()

        return {
            "pid": pid,
            "name": process_name,
            "status": "termination_requested",
            "message": "SIGTERM sent successfully.",
        }

    except psutil.NoSuchProcess:
        raise ValueError("The process no longer exists.")

    except psutil.AccessDenied:
        raise PermissionError(
            "Permission denied. This process cannot be terminated."
        )