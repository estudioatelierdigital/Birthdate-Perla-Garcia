document.addEventListener("DOMContentLoaded", () => {
    // --- 1. Lógica de la Cuenta Regresiva ---
    // Fecha y hora del evento extraídas de los datos: 3 de Octubre de 2026, 6:00 PM
    const eventDate = new Date("2026-10-10T18:00:00").getTime();

    const updateCountdown = () => {
        const now = new Date().getTime();
        const distance = eventDate - now;

        // Si la fecha ya pasó
        if (distance < 0) {
            document.getElementById("countdown").innerHTML = "<span>¡El evento ha comenzado! A festejar 🎉</span>";
            return;
        }

        // Cálculos de tiempo
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        // Actualizar el DOM (Añadiendo ceros a la izquierda si es menor a 10)
        document.getElementById("days").innerText = days.toString().padStart(2, '0');
        document.getElementById("hours").innerText = hours.toString().padStart(2, '0');
        document.getElementById("minutes").innerText = minutes.toString().padStart(2, '0');
        document.getElementById("seconds").innerText = seconds.toString().padStart(2, '0');
    };

    // Actualizar cada segundo
    setInterval(updateCountdown, 1000);
    updateCountdown(); // Llamada inicial para evitar retraso de 1 segundo

    // --- 2. Lógica del ductor de Música ---
    const audio = document.getElementById("bg-music");
    const musicToggleBtn = document.getElementById("music-toggle");
    const musicIcon = document.getElementById("music-icon");
    let isPlaying = false;

    const playAudio = () => {
        if (!isPlaying) {
            audio.play().then(() => {
                isPlaying = true;
                musicIcon.innerText = "⏸";
                document.removeEventListener('click', playAudio);
                document.removeEventListener('touchstart', playAudio);
            }).catch((error) => {
                console.log("El navegador bloqueó el autoplay. Esperando interacción manual.");
            });
        }
    };

    // Listeners globales para el primer toque o clic
    document.addEventListener('click', playAudio);
    document.addEventListener('touchstart', playAudio);

    // Control manual del botón flotante
    musicToggleBtn.addEventListener("click", (e) => {
        e.stopPropagation(); // Evita que se dispare el listener global al tocar el botón
        if (audio.paused) {
            audio.play();
            isPlaying = true;
            musicIcon.innerText = "⏸";
        } else {
            audio.pause();
            isPlaying = false;
            musicIcon.innerText = "🎵";
        }
    });
    
    // --- 3. Acción del botón de confirmación ---
    const rsvpBtn = document.getElementById("rsvp-btn");
    rsvpBtn.addEventListener("click", () => {
        window.open("https://wa.me/525565369365?text=¡Confirmo mi asistencia al cumple de Perla!", "_blank");
    });
});