import psutil


def get_process_list() -> list[dict]:
    processes = []

    for process in psutil.process_iter(
        [
            "pid",
            "name",
            "username",
            "status",
            "memory_info",
        ]
    ):
        try:
            info = process.info
            memory = info["memory_info"]

            processes.append({
                "pid": info["pid"],
                "name": info["name"] or "Unknown",
                "username": info["username"],
                "status": info["status"],
                "memory_bytes": memory.rss if memory else 0,
                "cpu_percent": process.cpu_percent(interval=None),
            })

        except (
            psutil.NoSuchProcess,
            psutil.AccessDenied,
            psutil.ZombieProcess,
        ):
            continue

    return sorted(
        processes,
        key=lambda process: process["pid"],
    )