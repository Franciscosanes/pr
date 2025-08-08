
document.addEventListener('DOMContentLoaded', function () {
  // Scroll suave al hacer clic en el botón "Ingresar"
  const boton = document.querySelector('.boton-ingresar');
  const destino = document.getElementById('textura');

  if (boton && destino) {
    boton.addEventListener('click', function (e) {
      e.preventDefault();
      destino.scrollIntoView({ behavior: 'smooth' });
    });
  }

  function PlayAudio() {
    const audio = document.getElementById("musica1");
    audio.play().catch((error) => {
        console.error("Error al intentar reproducir el audio:", error);
    });
}

// Agregar el evento de clic al documento para iniciar el audio
document.body.addEventListener("click", PlayAudio);
 
  // Cuenta regresiva para el 20 de septiembre de 2025
  function iniciarCuentaRegresiva2() {
    const destino = new Date('2025-09-20T00:00:00').getTime();

    const cuenta = setInterval(() => {
      const ahora = new Date().getTime();
      const diferencia = destino - ahora;

      if (diferencia <= 0) {
        clearInterval(cuenta);
        const contenedor = document.querySelector('.contenido-cuenta');
        if (contenedor) {
          contenedor.innerHTML = '<h2>¡Ya es el gran día!</h2>';
        }
        return;
      }

      const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
      const horas = Math.floor((diferencia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutos = Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60));
      const segundos = Math.floor((diferencia % (1000 * 60)) / 1000);

      document.getElementById('dias2').textContent = dias;
      document.getElementById('horas2').textContent = horas;
      document.getElementById('minutos2').textContent = minutos;
      document.getElementById('segundos2').textContent = segundos;
    }, 1000);
  }

  // Animación del recuadro al hacer scroll
  function animarRecuadroAlHacerScroll() {
    const elementos = document.querySelectorAll('.animado-scroll');
  
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('mostrar');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
  
    elementos.forEach(el => observer.observe(el));
  }


  function iniciarCarruselRetratos() {
    const imagenes = [
      "gre.jpeg",
      "gre1.jpeg",
      "gre2.jpeg",
      "gre3.jpeg",
      "gre4.jpeg",
      "gre5.jpeg",
      "gre6.jpeg",
      "gre7.jpeg",
    ];
  
    let indice = 0;
    const imagen = document.getElementById("imagen-carrusel");
  
    if (!imagen) return;
  
    setInterval(() => {
      indice = (indice + 1) % imagenes.length;
      imagen.style.opacity = 0;
      setTimeout(() => {
        imagen.src = imagenes[indice];
        imagen.style.opacity = 1;
      }, 300);
    }, 3000); // Cambia cada 3 segundos
  }


  // Ejecutar funciones al cargar
  iniciarCuentaRegresiva2();
  animarRecuadroAlHacerScroll();
  iniciarCarruselRetratos();


// 🔌 1. CONEXIÓN A SUPABASE (fuera del DOMContentLoaded)
const supabaseUrl = 'https://kgvqwmvqobhypwzgmjps.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtndnF3bXZxb2JoeXB3emdtanBzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ2Mzk2NzcsImV4cCI6MjA3MDIxNTY3N30.tPJhsvibzTE7qMVU2nz57uOs-xkGNchD0l7vhurqMRw';
const supabase = supabase.createClient(supabaseUrl, supabaseKey);

// 🚀 2. LÓGICA QUE ESPERA A QUE EL DOM SE CARGUE
document.addEventListener('DOMContentLoaded', function () {
  
  // Formulario de confirmación
  const form = document.getElementById('form-confirmacion');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const nombre = document.getElementById('nombre').value.trim();
    const acompanantes = parseInt(document.getElementById('acompanantes').value);
    const mensaje = document.getElementById('mensaje').value.trim();

    const { data, error } = await supabase
      .from('confirmaciones')
      .insert([{ nombre, acompanantes, mensaje }]);

    if (error) {
      alert('Error al confirmar. Intenta de nuevo.');
      console.error(error);
    } else {
      const resumen = `
  <strong>¡Gracias por confirmar, ${nombre}!</strong><br>
  <br>
  <u>Resumen de tu confirmación:</u><br>
  👤 <strong>Nombre:</strong> ${nombre}<br>
  👥 <strong>Acompañantes:</strong> ${acompanantes}<br>
  ✉️ <strong>Mensaje:</strong> ${mensaje || "Sin dedicatoria"}<br>
  <br>
  ¡Estamos felices de contar contigo en este día tan especial!
`;

const mensajeExito = document.getElementById('mensaje-exito');
mensajeExito.innerHTML = resumen;
mensajeExito.style.display = 'block';
form.reset();
    }
  });

});
  
});

