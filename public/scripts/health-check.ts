// @ts-nocheck
document.addEventListener('DOMContentLoaded', () => {
const shortHash = (h) => (h && h.length > 24 ? h.slice(0, 12) + '...' + h.slice(-8) : (h || 'N/A'));
    const container = document.getElementById('health-check-container');
    const cronSummaryCard = document.getElementById('cron-summary-card');

    const renderCronStatus = (cronData) => {
        if (!cronData) {
            cronSummaryCard.innerHTML = '<div class="remark warning">Cron status is not available.</div>';
            return;
        }

        let badgeClass = 'bg-gray fg-white';
        let statusText = cronData.status;
        if (cronData.status.startsWith('Success')) {
            badgeClass = 'bg-green fg-white';
            statusText = `✅ ${cronData.status}`;
        } else if (cronData.status === 'Failed') {
            badgeClass = 'bg-red fg-white';
            statusText = '❌ Failed';
        } else if (cronData.status === 'Running') {
            badgeClass = 'bg-cyan fg-white';
            statusText = '🏃 Running';
        }

        cronSummaryCard.innerHTML = `
            <div class="card w-100 p-4 text-center">
                <div class="mb-3">
                    <span class="d-inline-block px-4 py-2 text-bold ${badgeClass}">${statusText}</span>
                </div>
                <p class="m-1"><strong>Last Run:</strong> ${cronData.lastRun ? new Date(cronData.lastRun).toLocaleString() : 'N/A'}</p>
                <p class="m-1 fg-gray">Next scheduled run is at the top of the hour.</p>
            </div>
        `;
    };

    const renderFileStatus = (data) => {
        container.innerHTML = '';

        for (const [key, value] of Object.entries(data)) {
            if (key === 'cron' || key === 'raidboss') continue;

            const card = document.createElement('div');
            card.className = 'card w-100 mb-4';

            const header = document.createElement('div');
            header.className = 'card-header';
            header.innerHTML = `<div class="text-bold h5 m-0">${value.file || key}</div>`;
            card.appendChild(header);

            const content = document.createElement('div');
            content.className = 'card-content d-block p-0';

            const tableWrap = document.createElement('div');
            tableWrap.className = 'overflow';

            const table = document.createElement('table');
            table.className = 'table striped row-border m-0';

            let statusText = '';
            let statusClass = '';

            if (key === 'max_battles') {
                if (value.status === 'Success') {
                    statusText = '✅ Updated Successfully';
                    statusClass = 'fg-green text-bold';
                } else if (value.status === 'Failed') {
                    statusText = '❌ Update Failed';
                    statusClass = 'fg-red text-bold';
                } else {
                    statusText = value.status || 'Unknown';
                    statusClass = 'fg-amber text-bold';
                }

                table.innerHTML = `
                    <tbody>
                        <tr>
                            <td><strong>Status</strong></td>
                            <td class="${statusClass}">${statusText}</td>
                        </tr>
                        <tr>
                            <td>Last Checked</td>
                            <td>${value.lastChecked ? new Date(value.lastChecked).toLocaleString() : 'N/A'}</td>
                        </tr>
                    </tbody>
                `;
            } else {
                if (!value.localHash) {
                    statusText = '⚠️ Local file not found';
                    statusClass = 'fg-amber text-bold';
                } else if (value.remoteHash && value.localHash.toLowerCase() === value.remoteHash.toLowerCase()) {
                    statusText = '✅ Hashes match';
                    statusClass = 'fg-green text-bold';
                } else {
                    statusText = '❌ Hashes do not match';
                    statusClass = 'fg-red text-bold';
                }

                table.innerHTML = `
                    <thead>
                        <tr>
                            <th>Source</th>
                            <th>Hash</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Remote</td>
                            <td><code title="${value.remoteHash || ""}">${shortHash(value.remoteHash)}</code></td>
                        </tr>
                        <tr>
                            <td>Local</td>
                            <td><code title="${value.localHash || ""}">${shortHash(value.localHash)}</code></td>
                        </tr>
                        <tr>
                            <td><strong>Status</strong></td>
                            <td class="${statusClass}">${statusText}</td>
                        </tr>
                        <tr>
                            <td>Last Checked</td>
                            <td>${value.lastChecked ? new Date(value.lastChecked).toLocaleString() : 'N/A'}</td>
                        </tr>
                    </tbody>
                `;
            }

            tableWrap.appendChild(table);
            content.appendChild(tableWrap);
            card.appendChild(content);
            container.appendChild(card);
        }
    };

    fetch('/api/health-check')
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            renderCronStatus(data.cron);
            renderFileStatus(data);
        })
        .catch(error => {
            container.innerHTML = `<div class="remark alert">Failed to load health check data: ${error.message}</div>`;
            cronSummaryCard.innerHTML = '';
            console.error('Error fetching health check data:', error);
        });
});
