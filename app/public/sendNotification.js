function scheduleNotification(hour, title, body) {
    const now = new Date();
    const target = new Date();

    target.setHours(hour, 0, 0, 0);

    if (target <= now) {
        target.setDate(target.getDate() + 1);
    }

    const delay = target.getTime() - now.getTime();

    setTimeout(() => {
        navigator.serviceWorker.ready.then(registration => {
            registration.showNotification(title, {
                body,
                icon: "/icon.png",
                vibrate: [200, 100, 200],
                tag: title,
                renotify: true
            });
        });
    }, delay);
}

Notification.requestPermission().then(permission => {
    if (permission !== "granted") return;

    scheduleNotification(
        9,
        "Rutina de Skincare 🌞",
        "Es hora de tu rutina de la mañana"
    );

    scheduleNotification(
        21,
        "Rutina de Skincare 🌙",
        "Es hora de tu rutina de la noche"
    );
});
