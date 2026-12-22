import"./loadHeader-BX7uy8mO.js";document.addEventListener("DOMContentLoaded",()=>{const u=t=>t&&t.length>24?t.slice(0,12)+"..."+t.slice(-8):t||"N/A",l=document.getElementById("health-check-container"),o=document.getElementById("cron-summary-card"),m=t=>{if(!t){o.innerHTML='<div class="remark warning">Cron status is not available.</div>';return}let s="bg-gray fg-white",e=t.status;t.status.startsWith("Success")?(s="bg-green fg-white",e=`✅ ${t.status}`):t.status==="Failed"?(s="bg-red fg-white",e="❌ Failed"):t.status==="Running"&&(s="bg-cyan fg-white",e="🏃 Running"),o.innerHTML=`
            <div class="card w-100 p-4 text-center">
                <div class="mb-3">
                    <span class="d-inline-block px-4 py-2 text-bold ${s}">${e}</span>
                </div>
                <p class="m-1"><strong>Last Run:</strong> ${t.lastRun?new Date(t.lastRun).toLocaleString():"N/A"}</p>
                <p class="m-1 fg-gray">Next scheduled run is at the top of the hour.</p>
            </div>
        `},g=t=>{l.innerHTML="";for(const[s,e]of Object.entries(t)){if(s==="cron"||s==="raidboss")continue;const n=document.createElement("div");n.className="card w-100 mb-4";const c=document.createElement("div");c.className="card-header",c.innerHTML=`<div class="text-bold h5 m-0">${e.file||s}</div>`,n.appendChild(c);const i=document.createElement("div");i.className="card-content d-block p-0";const h=document.createElement("div");h.className="overflow";const r=document.createElement("table");r.className="table striped row-border m-0";let a="",d="";s==="max_battles"?(e.status==="Success"?(a="✅ Updated Successfully",d="fg-green text-bold"):e.status==="Failed"?(a="❌ Update Failed",d="fg-red text-bold"):(a=e.status||"Unknown",d="fg-amber text-bold"),r.innerHTML=`
                    <tbody>
                        <tr>
                            <td><strong>Status</strong></td>
                            <td class="${d}">${a}</td>
                        </tr>
                        <tr>
                            <td>Last Checked</td>
                            <td>${e.lastChecked?new Date(e.lastChecked).toLocaleString():"N/A"}</td>
                        </tr>
                    </tbody>
                `):(e.localHash?e.remoteHash&&e.localHash.toLowerCase()===e.remoteHash.toLowerCase()?(a="✅ Hashes match",d="fg-green text-bold"):(a="❌ Hashes do not match",d="fg-red text-bold"):(a="⚠️ Local file not found",d="fg-amber text-bold"),r.innerHTML=`
                    <thead>
                        <tr>
                            <th>Source</th>
                            <th>Hash</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Remote</td>
                            <td><code title="${e.remoteHash||""}">${u(e.remoteHash)}</code></td>
                        </tr>
                        <tr>
                            <td>Local</td>
                            <td><code title="${e.localHash||""}">${u(e.localHash)}</code></td>
                        </tr>
                        <tr>
                            <td><strong>Status</strong></td>
                            <td class="${d}">${a}</td>
                        </tr>
                        <tr>
                            <td>Last Checked</td>
                            <td>${e.lastChecked?new Date(e.lastChecked).toLocaleString():"N/A"}</td>
                        </tr>
                    </tbody>
                `),h.appendChild(r),i.appendChild(h),n.appendChild(i),l.appendChild(n)}};fetch("/api/health-check").then(t=>{if(!t.ok)throw new Error(`HTTP error! status: ${t.status}`);return t.json()}).then(t=>{m(t.cron),g(t)}).catch(t=>{l.innerHTML=`<div class="remark alert">Failed to load health check data: ${t.message}</div>`,o.innerHTML="",console.error("Error fetching health check data:",t)})});
