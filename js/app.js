// Toggle del menú de navegación en móviles
document.getElementById('toggle-nav').addEventListener('click', function() {
  const navList = document.getElementById('nav-list');
  navList.classList.toggle('show');
});

// Simulación de descarga del informe como texto plano
document.getElementById('download-btn').addEventListener('click', function() {
  const content = `
Documento de Informe de Lecciones Aprendidas en el Proceso de Verificación del Software

Portada:
Autor: Experto Developer
Fecha: 15 de octubre de 2023
Contexto: Análisis basado en pruebas de software y proyecto Django.

Introducción:
[Contenido completo de la introducción aquí...]

Lecciones Aprendidas:
1. [Lección 1...]
2. [Lección 2...]
etc.

Conclusiones:
[Contenido completo...]

Referencias:
[Lista...]
    `;
  const blob = new Blob([content], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'informe_lecciones_aprendidas.txt';
  a.click();
  URL.revokeObjectURL(url);
});

// Simulación de impresión
document.getElementById('print-btn').addEventListener('click', function() {
  window.print();
});

// Smooth scroll para enlaces de navegación
document.querySelectorAll('nav a').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    target.scrollIntoView({ behavior: 'smooth' });
  });
});
