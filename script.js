function iniciarRitual() {
    // 1. Cambiar atmósfera a luz dorada
    document.body.classList.add('luz-activa');
    
    // 2. Revelar todas las secciones ocultas
    const secciones = ['historia', 'aroma', 'contacto'];
    secciones.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.add('revelado');
    });

    // 3. Ocultar instrucción inicial
    const inst = document.getElementById('instruccion');
    if (inst) inst.style.display = 'none';

    // 4. Adaptar el menú al modo claro
    const menu = document.querySelector('.menu-soulot');
    if (menu) {
        menu.style.background = "rgba(255, 249, 230, 0.95)";
        document.querySelectorAll('.menu-soulot a').forEach(a => {
            a.style.color = "#1a2e22";
        });
    }
    
    console.log("Ritual Soulot: Secciones activadas y botones listos.");
}