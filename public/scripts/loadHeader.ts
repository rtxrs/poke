// @ts-nocheck
async function checkLoginStatus() {
    try {
        const response = await fetch('/api/check-auth-status');
        if (!response.ok) {
            return { loggedIn: false };
        }
        return await response.json();
    } catch (error) {
        console.error('Error checking login status:', error);
        return { loggedIn: false };
    }
}

document.addEventListener('DOMContentLoaded', async () => {
    const headerPlaceholder = document.getElementById('header-placeholder');
    if (headerPlaceholder) {
        try {
            const response = await fetch('/components/header.html');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const headerHtml = await response.text();
            headerPlaceholder.innerHTML = headerHtml;

            // Load sub-header
            const subheaderPlaceholder = document.getElementById('subheader-placeholder');
            if (subheaderPlaceholder) {
                try {
                    const subheaderResponse = await fetch('/components/subheader.html');
                    if (subheaderResponse.ok) {
                        subheaderPlaceholder.innerHTML = await subheaderResponse.text();
                    }
                } catch (error) {
                    console.error('Failed to load sub-header:', error);
                }
            }

            const mainTitle = document.getElementById('main-title');
            const navHome = document.getElementById('nav-home');
            const navLogin = document.getElementById('nav-login');
            const navRegister = document.getElementById('nav-register');
            const navDashboard = document.getElementById('nav-dashboard');
            const navLogout = document.getElementById('nav-logout');
            const mainAppbar = document.getElementById('main-appbar');

            const setLinkVisibility = (home = false, login = false, register = false, dashboard = false, logout = false) => {
                if (navHome) navHome.parentElement.style.display = home ? '' : 'none';
                if (navLogin) navLogin.parentElement.style.display = login ? '' : 'none';
                if (navRegister) navRegister.parentElement.style.display = register ? '' : 'none';
                if (navDashboard) navDashboard.parentElement.style.display = dashboard ? '' : 'none';
                if (navLogout) navLogout.parentElement.style.display = logout ? '' : 'none';
            };

            const path = window.location.pathname;
            const authStatus = await checkLoginStatus();

            // Team color accenting on Metro UI app-bar with guaranteed readable text contrast
            if (mainAppbar) {
                mainAppbar.classList.remove('bg-blue', 'bg-cobalt', 'bg-red', 'bg-crimson', 'bg-amber', 'fg-white', 'fg-dark');
                let appbarTextClass = '';
                let appbarTextColor = '';
                if (authStatus.loggedIn && authStatus.team) {
                    switch (authStatus.team) {
                        case 1: // Team Mystic
                            mainAppbar.classList.add('bg-cobalt', 'fg-white');
                            appbarTextClass = 'fg-white';
                            appbarTextColor = '#ffffff';
                            break;
                        case 2: // Team Valor
                            mainAppbar.classList.add('bg-crimson', 'fg-white');
                            appbarTextClass = 'fg-white';
                            appbarTextColor = '#ffffff';
                            break;
                        case 3: // Team Instinct (yellow -> dark text for high contrast)
                            mainAppbar.classList.add('bg-amber', 'fg-dark');
                            appbarTextClass = 'fg-dark';
                            appbarTextColor = '#1d1d1d';
                            break;
                        default:
                            break;
                    }
                }
                if (appbarTextColor) {
                    const hoverBg = authStatus.team === 3 ? 'rgba(0, 0, 0, 0.14)' : 'rgba(255, 255, 255, 0.18)';
                    mainAppbar.style.color = appbarTextColor;
                    mainAppbar.style.setProperty('--appbar-color', appbarTextColor);
                    mainAppbar.style.setProperty('--appbar-item-color', appbarTextColor);
                    mainAppbar.style.setProperty('--appbar-item-color-hover', appbarTextColor);
                    mainAppbar.style.setProperty('--appbar-item-background-hover', hoverBg);
                    mainAppbar.querySelectorAll('a, button, #main-title, #lite-mode-icon').forEach((el) => {
                        el.classList.remove('fg-white', 'fg-dark', 'fg-inherit');
                        el.classList.add(appbarTextClass);
                        el.style.color = appbarTextColor;
                    });
                }
            }

            if (path.includes('health-check.html')) {
                if (mainTitle) mainTitle.textContent = 'Service Health';
                setLinkVisibility(true, false, false, false, false);
                if (subheaderPlaceholder) {
                    subheaderPlaceholder.remove();
                }
            } else if (path === '/' || path.includes('index.html')) {
                if (authStatus.loggedIn) {
                    setLinkVisibility(false, false, false, true, true);
                    if (mainTitle) {
                        mainTitle.innerHTML = renderPlayerBadge({ userId: authStatus.userId, publicId: authStatus.publicId });
                    }
                } else {
                    setLinkVisibility(false, true, true, false, false);
                    if (mainTitle) {
                        mainTitle.textContent = 'Pokémon GO Player Dashboard';
                    }
                }
            } else if (path.includes('login.html')) {
                if (mainTitle) mainTitle.textContent = 'Login';
                setLinkVisibility(true, false, true, false, false);
            } else if (path.includes('register.html')) {
                if (mainTitle) mainTitle.textContent = 'Register';
                setLinkVisibility(true, true, false, false, false);
            } else if (path.includes('/me') || path.includes('private.html')) {
                setLinkVisibility(true, false, false, false, true);
                if (mainTitle && authStatus.userId) {
                    const badgeHtml = renderPlayerBadge({
                        userId: authStatus.userId,
                        publicId: authStatus.publicId
                    });
                    mainTitle.innerHTML = `${authStatus.username} | ${badgeHtml}`;
                } else if (mainTitle) {
                    mainTitle.textContent = authStatus.username || 'Player Dashboard';
                }
            }

            // Initialize Metro UI components AFTER auth link visibility & title are set
            if (window.Metro && typeof window.Metro.init === 'function') {
                window.Metro.init();
            }

            // Sync active subheader tab highlight on load & hashchange
            const syncSubheaderActiveTab = () => {
                const subLinks = document.querySelectorAll('.sub-header a');
                if (!subLinks.length) return;
                const validTabs = ['character', 'pokemon', 'pokedex', 'statistics', 'tools'];
                const rawHash = window.location.hash.replace('#', '');
                const active = validTabs.includes(rawHash) ? rawHash : 'character';
                subLinks.forEach((link) => {
                    const isActive = link.id === `nav-${active}`;
                    link.classList.remove('bg-amber', 'bg-cobalt', 'bg-crimson', 'fg-dark', 'fg-white', 'text-bold', 'active');
                    link.style.color = '';
                    if (isActive) {
                        link.classList.add('active', 'text-bold');
                        if (authStatus.loggedIn && authStatus.team === 3) {
                            link.classList.add('bg-amber', 'fg-dark');
                            link.style.color = '#1d1d1d';
                        } else if (authStatus.loggedIn && authStatus.team === 2) {
                            link.classList.add('bg-crimson', 'fg-white');
                            link.style.color = '#ffffff';
                        } else {
                            link.classList.add('bg-cobalt', 'fg-white');
                            link.style.color = '#ffffff';
                        }
                    }
                });
            };
            syncSubheaderActiveTab();
            window.addEventListener('hashchange', syncSubheaderActiveTab);

            const appBarMenu = document.querySelector('.app-bar-menu');
            if (appBarMenu) {
                appBarMenu.classList.add('nav-ready');
            }

            // --- Dark Mode Only ---
            document.documentElement.classList.add('dark-side');
            document.body.setAttribute('data-theme', 'dark');

            // --- Lite Mode Logic (reactive, no page reload) ---
            const liteModeToggle = document.getElementById('lite-mode-toggle');
            const liteIcon = document.getElementById('lite-mode-icon');
            let liteObserver = null;

            const setImagesHidden = (root, hidden) => {
                if (!root || !root.querySelectorAll) return;
                if (root.tagName === 'IMG') {
                    root.classList.toggle('d-none', hidden);
                }
                root.querySelectorAll('img').forEach((img) => img.classList.toggle('d-none', hidden));
            };

            const defaultTeamColor = (authStatus.loggedIn && authStatus.team === 3)
                ? '#1d1d1d'
                : ((authStatus.loggedIn && authStatus.team) ? '#ffffff' : '');

            const applyLiteMode = (enabled, dispatch = false) => {
                localStorage.setItem('liteMode', enabled ? 'enabled' : 'disabled');
                if (liteModeToggle) {
                    liteModeToggle.setAttribute('aria-pressed', enabled ? 'true' : 'false');
                    if (enabled) {
                        liteModeToggle.classList.remove('bg-transparent', 'fg-white');
                        liteModeToggle.classList.add('bg-amber', 'fg-dark');
                        liteModeToggle.style.color = '#1d1d1d';
                        if (liteIcon) liteIcon.style.color = '#1d1d1d';
                    } else {
                        liteModeToggle.classList.remove('bg-amber', 'fg-dark');
                        liteModeToggle.classList.add('bg-transparent');
                        liteModeToggle.style.color = defaultTeamColor;
                        if (liteIcon) liteIcon.style.color = defaultTeamColor;
                    }
                }
                setImagesHidden(document.body, enabled);
                if (liteObserver) {
                    liteObserver.disconnect();
                    liteObserver = null;
                }
                if (enabled) {
                    liteObserver = new MutationObserver((mutations) => {
                        for (const mutation of mutations) {
                            for (const node of mutation.addedNodes) {
                                if (node.nodeType === 1) {
                                    setImagesHidden(node, true);
                                }
                            }
                        }
                    });
                    liteObserver.observe(document.body, { childList: true, subtree: true });
                }
                if (dispatch) {
                    window.dispatchEvent(new CustomEvent('litemode:changed', { detail: { enabled } }));
                }
            };

            applyLiteMode(localStorage.getItem('liteMode') === 'enabled', false);

            if (liteModeToggle) {
                liteModeToggle.addEventListener('click', () => {
                    const currentStatus = localStorage.getItem('liteMode') === 'enabled';
                    applyLiteMode(!currentStatus, true);
                });
            }
        } catch (error) {
            console.error('loadHeader.js: Failed to load header:', error);
        }
    }
});

// Register Service Worker for caching external images
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .catch(error => {
                console.error('ServiceWorker registration failed: ', error);
            });
    });
}
