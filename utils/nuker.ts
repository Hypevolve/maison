export const nuker = async (confirm = true) => {
    if (confirm && !window.confirm('This will wipe all local data and reload. Are you sure?')) {
        return;
    }
    console.log('☢️ INITIATING NUCLEAR CLEANUP ☢️');

    // 1. Clear LocalStorage
    localStorage.clear();
    console.log('✅ LocalStorage cleared');

    // 2. Clear SessionStorage
    sessionStorage.clear();
    console.log('✅ SessionStorage cleared');

    // 3. Unregister all Service Workers
    if ('serviceWorker' in navigator) {
        const registrations = await navigator.serviceWorker.getRegistrations();
        for (const registration of registrations) {
            await registration.unregister();
            console.log('✅ ServiceWorker unregistered:', registration.scope);
        }
    }

    // 4. Delete all Caches
    if ('caches' in window) {
        const cacheNames = await caches.keys();
        for (const name of cacheNames) {
            await caches.delete(name);
            console.log('✅ Cache deleted:', name);
        }
    }

    // 5. Clear Cookies (Basic attempt)
    document.cookie.split(";").forEach((c) => {
        document.cookie = c.replace(/^ +/, "").replace(/=.*/, "=;expires=" + new Date().toUTCString() + ";path=/");
    });
    console.log('✅ Cookies cleared');

    console.log('🔄 RELOADING PAGE...');
    window.location.reload();
};
