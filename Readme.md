````
# LinuxScope

A lightweight Linux system monitoring dashboard built with **FastAPI**, **Python**, and **vanilla JavaScript**. LinuxScope provides a simple web interface for viewing system resource usage and inspecting running processes and system services.

## Features

- **System dashboard:** CPU usage, memory usage, disk usage, and system uptime.
- **Process monitoring:** View running processes and inspect their details.
- **Process control:** Request process termination from the dashboard. Critical processes are protected by backend checks.
- **Systemd service monitoring:** View service status and inspect service details and logs.
- **Web interface:** HTML, JavaScript, and Tailwind CSS CDN.
- **Lightweight setup:** Runs directly on Linux without Docker.

> LinuxScope is a personal learning project. Process termination is a potentially disruptive operation; use it carefully.

## Tech Stack

- Python
- FastAPI
- Uvicorn
- psutil
- Jinja2
- HTML, JavaScript, and Tailwind CSS CDN
- Linux `systemctl` and `journalctl` commands

## Requirements

- Linux system with systemd
- Python 3.10 or newer
- `pip` and `venv`

Check your Python version:

```bash
python3 --version
````

## **Project Structure**

```
linuxscope/
├── app/
│   ├── main.py
│   ├── api/
│   │   └── routes/
│   │       ├── system.py
│   │       ├── processes.py
│   │       └── services.py
│   ├── services/
│   │   ├── monitoring/
│   │   │   └── system_metrics.py
│   │   ├── processes/
│   │   │   ├── process_monitor.py
│   │   │   └── process_control.py
│   │   └── systemd/
│   │       └── service_monitor.py
│   ├── templates/
│   │   ├── base.html
│   │   ├── index.html
│   │   ├── processes.html
│   │   └── services.html
│   └── static/
│       └── js/
│           ├── theme.js
│           ├── dashboard.js
│           ├── processes.js
│           └── services.js
├── tests/
├── scripts/
├── docs/
├── requirements.txt
└── README.md
```

## **Installation**

Clone the repository and enter the project directory:

```
git clone <repository-url>
cd linuxscope
```

Create and activate a virtual environment:

```
python3 -m venv .venv
source .venv/bin/activate
```

Install the dependencies:

```
pip install -r requirements.txt
```

If you do not have a `requirements.txt` file yet, install the packages directly:

```
pip install fastapi uvicorn psutil jinja2
```

## **Run the Application**

From the project root, start the development server:

```
uvicorn app.main:app --reload
```

Open the dashboard in your browser:

```
http://127.0.0.1:8000
```

To stop the development server, press `Ctrl+C` in the terminal.

## **API Endpoints**

| Method | Endpoint                         | Purpose                     |
| ------ | -------------------------------- | --------------------------- |
| `GET`  | `/`                              | Dashboard page              |
| `GET`  | `/api/system`                    | System metrics              |
| `GET`  | `/processes`                     | Process monitoring page     |
| `GET`  | `/api/processes`                 | Process information         |
| `POST` | `/api/processes/{pid}/terminate` | Request process termination |
| `GET`  | `/services`                      | Systemd services page       |
| `GET`  | `/api/services`                  | List services               |
| `GET`  | `/api/services/{unit}`           | Service details             |
| `GET`  | `/api/services/{unit}/logs`      | Recent service logs         |

Check the available API routes and their schemas through FastAPI's interactive documentation:

```
http://127.0.0.1:8000/docs
```

## **Permissions and Limitations**

- LinuxScope should be run as a regular user, not as root.
- Some system services and journal logs may require additional permissions to view.
- Process information and service visibility depend on the permissions of the user running LinuxScope.
- Service monitoring uses systemd commands and therefore requires a systemd-based Linux distribution.
- The development server uses `--reload`; use an appropriate production server configuration before deploying it publicly.
- Do not expose the dashboard to an untrusted network without adding authentication and appropriate security controls.

## **Development**

Run the application with automatic reload enabled:

```
uvicorn app.main:app --reload
```

Run tests, if test cases have been added:

```
pytest
```

## **Purpose**

LinuxScope is being developed as a lightweight Linux monitoring dashboard and a hands-on project for learning **Linux administration, Python backend development, APIs, and DevOps fundamentals**.

