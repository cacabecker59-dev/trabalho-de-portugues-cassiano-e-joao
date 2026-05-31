// =========================
// BARRA DE PROGRESSO
// =========================

window.addEventListener("scroll", () => {

    const windowScroll =
        document.documentElement.scrollTop;

    const height =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const scrolled =
        (windowScroll / height) * 100;

    document.getElementById("progress-bar")
        .style.width = scrolled + "%";

});

// =========================
// SCROLL SUAVE
// =========================

document
.querySelectorAll('a[href^="#"]')
.forEach(link => {

    link.addEventListener("click", function(e){

        e.preventDefault();

        const target =
            document.querySelector(
                this.getAttribute("href")
            );

        target.scrollIntoView({
            behavior:"smooth"
        });

    });

});

// =========================
// REVEAL ANIMATION
// =========================

const observer =
new IntersectionObserver(

(entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},

{
    threshold:0.15
}

);

document
.querySelectorAll(
".section,.stat-card,.book,.timeline-item,.conclusion-card"
)
.forEach(el => {

    el.classList.add("hidden");

    observer.observe(el);

});

// =========================
// MODO ESCURO
// =========================

const darkBtn =
document.getElementById("dark-mode");

darkBtn.addEventListener(
"click",
() => {

    document.body.classList.toggle("light-mode");

    if(
        document.body.classList.contains(
        "light-mode"
        )
    ){

        darkBtn.innerHTML = "☀️";

    }else{

        darkBtn.innerHTML = "🌙";

    }

}
);

// =========================
// EFEITO PARALLAX
// =========================

window.addEventListener(
"scroll",
() => {

    const scrollY =
    window.scrollY;

    const heroImage =
    document.querySelector(
    ".hero-image"
    );

    heroImage.style.transform =
    `translateY(${scrollY * 0.08}px)`;

}
);

// =========================
// CONTADOR ANIMADO
// =========================

const counters =
document.querySelectorAll(
".stat-card h2"
);

const speed = 50;

function startCounter() {

    counters.forEach(counter => {

        const target =
        +counter.innerText;

        let count = 0;

        const updateCount = () => {

            const increment =
            target / speed;

            if(count < target){

                count += increment;

                counter.innerText =
                Math.floor(count);

                requestAnimationFrame(
                updateCount
                );

            }else{

                counter.innerText =
                target;
            }

        };

        updateCount();

    });

}

const statsSection =
document.querySelector(".stats");

const statsObserver =
new IntersectionObserver(

(entries)=>{

    if(entries[0].isIntersecting){

        startCounter();

        statsObserver.unobserve(
        statsSection
        );

    }

}

);

statsObserver.observe(
statsSection
);

// =========================
// EFEITO 3D NOS LIVROS
// =========================

const books =
document.querySelectorAll(
".book"
);

books.forEach(book => {

    book.addEventListener(
    "mousemove",
    (e)=>{

        const rect =
        book.getBoundingClientRect();

        const x =
        e.clientX - rect.left;

        const y =
        e.clientY - rect.top;

        const rotateY =
        (x / rect.width - 0.5)
        * 20;

        const rotateX =
        (0.5 - y / rect.height)
        * 20;

        book.style.transform =
        `
        perspective(1000px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        scale(1.05)
        `;

    }
    );

    book.addEventListener(
    "mouseleave",
    ()=>{

        book.style.transform =
        `
        perspective(1000px)
        rotateX(0deg)
        rotateY(0deg)
        scale(1)
        `;

    }
    );

});

// =========================
// BOTÃO TOPO
// =========================

const topButton =
document.querySelector(
".back-to-top"
);

window.addEventListener(
"scroll",
()=>{

    if(window.scrollY > 500){

        topButton.style.opacity = "1";
        topButton.style.visibility = "visible";

    }else{

        topButton.style.opacity = "0";
        topButton.style.visibility = "hidden";

    }

}
);

// =========================
// DIGITAÇÃO HERO
// =========================

const title =
document.querySelector(
".hero-content h1"
);

const originalText =
title.innerHTML;

title.innerHTML = "";

let i = 0;

function typeWriter(){

    if(i < originalText.length){

        title.innerHTML +=
        originalText.charAt(i);

        i++;

        setTimeout(
        typeWriter,
        35
        );

    }

}

window.addEventListener(
"load",
typeWriter
);

// =========================
// PARTICULAS FLUTUANTES
// =========================

for(let i = 0; i < 25; i++){

    const particle =
    document.createElement("span");

    particle.classList.add(
    "particle"
    );

    particle.style.left =
    Math.random() * 100 + "%";

    particle.style.animationDuration =
    6 + Math.random() * 8 + "s";

    particle.style.animationDelay =
    Math.random() * 5 + "s";

    document.body.appendChild(
    particle
    );

}

console.log(
"Criador Cassiano..."
);