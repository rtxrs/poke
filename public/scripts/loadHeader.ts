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

            // Team color accenting on Metro UI app-bar only (body stays standard Metro light/dark)
            if (mainAppbar) {
                mainAppbar.classList.remove('bg-blue', 'bg-red', 'bg-amber', 'fg-white', 'fg-dark');
                if (authStatus.loggedIn && authStatus.team) {
                    switch (authStatus.team) {
                        case 1: // Team Mystic
                            mainAppbar.classList.add('bg-blue', 'fg-white');
                            break;
                        case 2: // Team Valor
                            mainAppbar.classList.add('bg-red', 'fg-white');
                            break;
                        case 3: // Team Instinct
                            mainAppbar.classList.add('bg-amber', 'fg-dark');
                            break;
                        default:
                            break;
                    }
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
                    link.classList.toggle('active', isActive);
                    link.classList.toggle('bg-cobalt', isActive);
                    link.classList.toggle('fg-white', isActive);
                    link.classList.toggle('text-bold', isActive);
                });
            };
            syncSubheaderActiveTab();
            window.addEventListener('hashchange', syncSubheaderActiveTab);

            const appBarMenu = document.querySelector('.app-bar-menu');
            if (appBarMenu) {
                appBarMenu.classList.add('nav-ready');
            }

            // --- OS-Aware Theme Toggle Logic ---
            const themeToggleBtn = document.getElementById('theme-toggle');
            const themeIcon = document.getElementById('theme-icon');

            const getInitialTheme = () => {
                const saved = localStorage.getItem('theme');
                if (saved === 'dark' || saved === 'light') return saved;
                return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
            };

            const updateThemeUI = (theme) => {
                const isDark = theme === 'dark';
                document.documentElement.classList.toggle('dark-side', isDark);
                document.body.setAttribute('data-theme', theme);
                localStorage.setItem('theme', theme);

                if (themeIcon) {
                    themeIcon.className = isDark ? 'mif-sunny' : 'mif-moon-right';
                }
                if (themeToggleBtn) {
                    themeToggleBtn.setAttribute('aria-pressed', String(isDark));
                    themeToggleBtn.setAttribute('title', isDark ? 'Switch to light theme' : 'Switch to dark theme');
                }
            };

            updateThemeUI(getInitialTheme());

            if (themeToggleBtn) {
                themeToggleBtn.addEventListener('click', () => {
                    const current = document.documentElement.classList.contains('dark-side') ? 'dark' : 'light';
                    updateThemeUI(current === 'dark' ? 'light' : 'dark');
                });
            }

            // --- Lite Mode Logic (Metro UI d-none on images) ---
            const liteModeToggle = document.getElementById('lite-mode-toggle');
            const isLiteMode = localStorage.getItem('liteMode') === 'enabled';

            const hideImagesIn = (root) => {
                if (!root || !root.querySelectorAll) return;
                if (root.tagName === 'IMG') {
                    root.classList.add('d-none');
                }
                root.querySelectorAll('img').forEach((img) => img.classList.add('d-none'));
            };

            if (isLiteMode) {
                if (liteModeToggle) {
                    liteModeToggle.classList.add('bg-amber', 'fg-dark');
                    liteModeToggle.setAttribute('aria-pressed', 'true');
                }
                hideImagesIn(document.body);
                const observer = new MutationObserver((mutations) => {
                    for (const mutation of mutations) {
                        for (const node of mutation.addedNodes) {
                            if (node.nodeType === 1) {
                                hideImagesIn(node);
                            }
                        }
                    }
                });
                observer.observe(document.body, { childList: true, subtree: true });
            }

            if (liteModeToggle) {
                liteModeToggle.addEventListener('click', () => {
                    const currentStatus = localStorage.getItem('liteMode') === 'enabled';
                    localStorage.setItem('liteMode', !currentStatus ? 'enabled' : 'disabled');
                    window.location.reload();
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
