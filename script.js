// Theme Toggle Elements
const desktopSwitch = document.getElementById('checkbox');
const mobileSwitch = document.getElementById('checkbox-mobile');
const bodyElement = document.body;

function handleThemeToggle(isChecked) {
    if (isChecked) {
        bodyElement.classList.add('light-theme');
        localStorage.setItem('portfolio-theme', 'light');
    } else {
        bodyElement.classList.remove('light-theme');
        localStorage.setItem('portfolio-theme', 'dark');
    }

    if (desktopSwitch) desktopSwitch.checked = isChecked;
    if (mobileSwitch) mobileSwitch.checked = isChecked;
}

// Load Saved Theme
const savedTheme = localStorage.getItem('portfolio-theme');
const isLightTheme = savedTheme === 'light';

if (isLightTheme) {
    bodyElement.classList.add('light-theme');
}

if (desktopSwitch) desktopSwitch.checked = isLightTheme;
if (mobileSwitch) mobileSwitch.checked = isLightTheme;

// Desktop Toggle
if (desktopSwitch) {
    desktopSwitch.addEventListener('change', (e) => {
        handleThemeToggle(e.target.checked);
    });
}

// Mobile Toggle
if (mobileSwitch) {
    mobileSwitch.addEventListener('change', (e) => {
        handleThemeToggle(e.target.checked);
    });
}

// 🌟 Hamburger Drawer Controls
const hamburgerBtn = document.getElementById('hamburger-btn');
const navDrawer = document.getElementById('nav-drawer');
const navOverlay = document.getElementById('nav-overlay');
const closeDrawerBtn = document.getElementById('close-drawer-btn');
const mobileLinks = document.querySelectorAll('.mobile-link');

function openMenu() {
    hamburgerBtn.classList.add('active');
    navDrawer.classList.add('open');
    navOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeMenu() {
    hamburgerBtn.classList.remove('active');
    navDrawer.classList.remove('open');
    navOverlay.classList.remove('open');
    document.body.style.overflow = 'auto';
}

if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', () => {
        if (navDrawer.classList.contains('open')) {
            closeMenu();
        } else {
            openMenu();
        }
    });
}

if (closeDrawerBtn) closeDrawerBtn.addEventListener('click', closeMenu);
if (navOverlay) navOverlay.addEventListener('click', closeMenu);

// Click hone par drawer apne aap band ho jaye
mobileLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
});

// Dynamic Year
const yearSpan = document.getElementById('year');
if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}

