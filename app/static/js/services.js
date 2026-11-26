const serviceTable = document.getElementById("service-table");
const serviceSearch = document.getElementById("service-search");
const serviceCount = document.getElementById("service-count");
const serviceError = document.getElementById("service-error");

const logSection = document.getElementById("log-section");
const logTitle = document.getElementById("log-title");
const serviceLogs = document.getElementById("service-logs");

let allServices = [];


function createCell(value) {
    const cell = document.createElement("td");

    cell.className = "py-3 pr-4";
    cell.textContent = value || "N/A";

    return cell;
}


function renderServices() {
    const search = serviceSearch.value.trim().toLowerCase();

    const filtered = allServices.filter(service => {
        return (
            service.name.toLowerCase().includes(search) ||
            service.description.toLowerCase().includes(search)
        );
    });

    serviceCount.textContent = filtered.length;

    const fragment = document.createDocumentFragment();

    for (const service of filtered) {
        const row = document.createElement("tr");

        row.className =
            "border-b border-slate-200 dark:border-slate-800";

        row.appendChild(createCell(service.name));
        row.appendChild(createCell(service.active));
        row.appendChild(createCell(service.sub));
        row.appendChild(createCell(service.description));

        const actionsCell = document.createElement("td");
        actionsCell.className = "py-3";

        const logsButton = document.createElement("button");

        logsButton.textContent = "View Logs";

        logsButton.className =
            "rounded-lg border border-blue-500/30 " +
            "bg-blue-500/10 px-3 py-1.5 text-xs " +
            "font-medium text-blue-600 hover:bg-blue-500/20 " +
            "dark:text-blue-400";

        logsButton.addEventListener("click", () => {
            viewServiceLogs(service.name);
        });

        actionsCell.appendChild(logsButton);
        row.appendChild(actionsCell);

        fragment.appendChild(row);
    }

    serviceTable.replaceChildren(fragment);
}


async function updateServices() {
    try {
        const response = await fetch("/api/services");

        if (!response.ok) {
            throw new Error("Unable to retrieve services.");
        }

        allServices = await response.json();

        serviceError.classList.add("hidden");

        renderServices();

    } catch (error) {
        console.error("Service monitoring error:", error);

        serviceError.textContent = error.message;
        serviceError.classList.remove("hidden");
    }
}


async function viewServiceLogs(serviceName) {
    try {
        const response = await fetch(
            `/api/services/${encodeURIComponent(serviceName)}/logs`
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.detail || "Unable to retrieve logs.");
        }

        logTitle.textContent = `Logs: ${serviceName}`;

        serviceLogs.textContent =
            result.logs || "No recent logs available.";

        logSection.classList.remove("hidden");

    } catch (error) {
        serviceLogs.textContent = error.message;
        logSection.classList.remove("hidden");
    }
}


serviceSearch.addEventListener("input", renderServices);

document.getElementById("close-logs").addEventListener("click", () => {
    logSection.classList.add("hidden");
});

updateServices();

setInterval(updateServices, 10000);