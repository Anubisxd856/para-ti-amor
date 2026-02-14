const mensajes = [
    "Hola mi amor 🥺🌹",
    "Sé que estos días no han sido fáciles...",
    "Y que te has sentido un poquito triste...",
    "Pero quiero que me mires a los ojos y recuerdes algo ❤️",
    "Eres la mujer más valiente y hermosa que conozco",
    "No estás sola en esto, aca esta tu niño que estara a tu lado",
    "Eres la persona más importante de mi vida y mi mundo entero eres tu",
    "Mi lugar favorito en el mundo es a tu lado",
    "Siempre estare para ti, en las buenas y en las malas",
    "Siempre voy a cuidarte y a proteger tu sonrisa",
    "cuidar tu corazoncito bien hermosho",
    "Siempre voy a elegirte, una y mil veces más",
    "Porque TE AMO con todo mi corazón, Mi Amor 💖",
    "¿Estás lista para tu sorpresa?..."
];

let i = 0;
let lluviaInicial;

function mostrarMensaje() {
    const musica = document.getElementById("musicaFondo");

    if (i < mensajes.length) {
        const chat = document.getElementById("chat");
        const sonido = document.getElementById("sonido");

        const div = document.createElement("div");
        div.className = "mensaje";
        div.textContent = mensajes[i];

        chat.appendChild(div);
        chat.scrollTop = chat.scrollHeight;

        if (sonido) sonido.play().catch(() => {});

        i++;
        setTimeout(mostrarMensaje, 3000);

    } else {
        document.getElementById("oso").style.bottom = "20px";

        setTimeout(() => {
            const abrazo = document.getElementById("abrazoFinal");
            if (abrazo) {
                abrazo.style.display = "flex";
                abrazo.classList.add("mostrar");
            }

            if (musica) musica.volume = 1.0;

            // Intensificar corazones al final
            setInterval(crearCorazon, 150); 
        }, 4000);
    }
}

function crearCorazon() {
    const corazon = document.createElement("div");
    corazon.className = "corazon";
    corazon.innerHTML = Math.random() > 0.5 ? "❤️" : "💖"; 
    corazon.style.left = Math.random() * 100 + "vw";
    
    const size = Math.random() * 20 + 15;
    corazon.style.fontSize = size + "px";

    document.body.appendChild(corazon);

    setTimeout(() => {
        corazon.remove();
    }, 5000);
}

// Esta función se activa al hacer clic en el botón
function empezarSorpresa() {
    // 1. Ocultar el botón
    document.getElementById("pantallaInicio").style.display = "none";
    
    // 2. Iniciar música
    const musica = document.getElementById("musicaFondo");
    if (musica) {
        musica.volume = 0.6;
        musica.play().catch(error => console.log("Error audio:", error));
    }
    
    // 3. Iniciar lluvia y mensajes
    lluviaInicial = setInterval(crearCorazon, 400);
    mostrarMensaje();
}