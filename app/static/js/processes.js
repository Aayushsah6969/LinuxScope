const processTable = document.getElementById("process-table");
const processSearch = document.getElementById("process-search");
const processCount = document.getElementById("process-count");
const processError = document.getElementById("process-error");

let allProcesses = [];

function formatMemory(bytes) {
    const value = Number(bytes);

    if (!Number.isFinite(value)) {
        return "N/A";
    }

    return `${(value / 1024 / 1024).toFixed(1)} MB`;
}

function createCell(value) {
    const cell = document.createElement("td");

    cell.className = "py-3 pr-4";
    cell.textContent = value ?? "N/A";

    return cell;
}

function renderProcesses() {
    const search = processSearch.value.trim().toLowerCase();

    const filtered = allProcesses.filter(process => {
        const pid = String(process.pid ?? "");
        const name = String(process.name ?? "Unknown");

        return (
            pid.includes(search) ||
            name.toLowerCase().includes(search)
        );
    });

    processCount.textContent = filtered.length;

    const fragment = document.createDocumentFragment();

    for (const process of filtered) {
        const row = document.createElement("tr");

        row.className =
            "border-b border-slate-200 dark:border-slate-800";

        const cpu = Number(process.cpu_percent);

        row.appendChild(createCell(process.pid));
        row.appendChild(createCell(process.name));
        row.appendChild(createCell(process.username));
        row.appendChild(createCell(process.status));

        row.appendChild(
            createCell(
                Number.isFinite(cpu)
                    ? `${cpu.toFixed(1)}%`
                    : "N/A"
            )
        );

        row.appendChild(
            createCell(formatMemory(process.memory_bytes))
        );

        const actionsCell = document.createElement("td");
        actionsCell.className = "py-3";

        const terminateButton = document.createElement("button");

        terminateButton.textContent = "Terminate";

        terminateButton.className =
            "rounded-lg border border-red-500/30 " +
            "bg-red-500/10 px-3 py-1.5 text-xs " +
            "font-medium text-red-600 hover:bg-red-500/20 " +
            "dark:text-red-400";

        if (Number(process.pid) <= 1) {
            terminateButton.disabled = true;
            terminateButton.textContent = "Protected";

            terminateButton.classList.add(
                "opacity-50",
                "cursor-not-allowed"
            );
        }

        terminateButton.addEventListener("click", () => {
            requestTermination(process.pid, process.name);
        });

        actionsCell.appendChild(terminateButton);
        row.appendChild(actionsCell);

        fragment.appendChild(row);
    }

    processTable.replaceChildren(fragment);
}

async function updateProcesses() {
    try {
        const response = await fetch("/api/processes");

        if (!response.ok) {
            throw new Error("Process API request failed");
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
            throw new Error("Unexpected process API response");
        }

        allProcesses = data;

        processError.classList.add("hidden");

        renderProcesses();

    } catch (error) {
        console.error("Process monitoring error:", error);

        processError.textContent =
            "Unable to display process information. Check the browser console.";

        processError.classList.remove("hidden");
    }
}

async function requestTermination(pid, name) {
    const confirmed = window.confirm(
        `Are you sure you want to terminate ${name} (PID ${pid})?`
    );

    if (!confirmed) {
        return;
    }

    try {
        const response = await fetch(
            `/api/processes/${pid}/terminate`,
            {
                method: "POST",
            }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.detail || "Termination failed.");
        }

        window.alert(
            `Termination requested for ${name} (PID ${pid}).`
        );

        await updateProcesses();

    } catch (error) {
        window.alert(error.message);
    }
}

processSearch.addEventListener("input", renderProcesses);

updateProcesses();

setInterval(updateProcesses, 5000);