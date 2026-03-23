// SCROLL HERO
document.getElementById("btnPlanes").addEventListener("click", ()=>{
    document.getElementById("planes").scrollIntoView({behavior:"smooth"});
});

// MODAL INFO
const info={
    instagram:["Instagram","Crecimiento real de tu cuenta"],
    ads:["Publicidad","Campañas que venden"],
    diseno:["Diseño","Contenido profesional"],
    basico:["Básico","Ideal para empezar"],
    pro:["Pro","Más alcance y contenido"],
    premium:["Premium","Gestión total"]
};

document.querySelectorAll(".btn-ver").forEach(btn=>{
    btn.addEventListener("click", ()=>{
        let servicio = btn.dataset.servicio;

        if(!info[servicio]) return;

        document.getElementById("modalTitulo").innerText=info[servicio][0];
        document.getElementById("modalTexto").innerText=info[servicio][1];
        document.getElementById("modal").style.display="flex";
    });
});

// CERRAR MODAL
document.querySelector(".cerrar").onclick = ()=>{
    document.getElementById("modal").style.display="none";
};

window.onclick = function(e){
    let modal = document.getElementById("modal");
    if(e.target === modal){
        modal.style.display="none";
    }
};

// FORMULARIO WHATSAPP
document.getElementById("formContacto").addEventListener("submit", function(e){
    e.preventDefault();

    let nombre=document.getElementById("nombre").value;
    let email=document.getElementById("email").value;
    let mensaje=document.getElementById("mensaje").value;

    let texto = `Hola, soy ${nombre} (${email}) - ${mensaje}`;
    let url=`https://wa.me/5491100000000?text=${encodeURIComponent(texto)}`;

    window.open(url,"_blank");
});

// CONTRATAR PLAN
document.querySelectorAll(".btn-plan").forEach(btn=>{
    btn.addEventListener("click", ()=>{
        let plan = btn.dataset.plan;
        let texto = `Quiero contratar el plan ${plan}`;
        let url=`https://wa.me/5491100000000?text=${encodeURIComponent(texto)}`;

        window.open(url,"_blank");
    });
});

// ANIMACIÓN SCROLL (FIX seguro)
window.addEventListener("scroll", ()=>{
    document.querySelectorAll(".producto").forEach(p=>{
        let top = p.getBoundingClientRect().top;
        if(top < window.innerHeight - 50){
            p.style.opacity = "1";
            p.style.transform = "translateY(0)";
        }
    });
});

// FEATURES ANIMACIÓN
window.addEventListener("scroll", () => {
    document.querySelectorAll(".feature").forEach(el => {
        const top = el.getBoundingClientRect().top;
        if(top < window.innerHeight - 100){
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
        }
    });
});

// CONTADOR
document.querySelectorAll(".counter").forEach(counter => {
    const update = () => {
        const target = +counter.getAttribute("data-target");
        const current = +counter.innerText;
        const inc = target / 100;

        if(current < target){
            counter.innerText = Math.ceil(current + inc);
            setTimeout(update, 20);
        } else {
            counter.innerText = target;
        }
    };
    update();
});

// =========================
// NAVBAR SCROLL EFFECT
// =========================
const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    if(window.scrollY > 50){
        header.classList.add("scrolled");
    }else{
        header.classList.remove("scrolled");
    }
});


// =========================
// ACTIVE LINK SCROLL
// =========================
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;

        if(scrollY >= sectionTop && scrollY < sectionTop + sectionHeight){
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");

        if(link.getAttribute("href") === "#" + current){
            link.classList.add("active");
        }
    });
});

// =========================
// VALIDACIÓN + UX PRO
// =========================
const form = document.getElementById("formContacto");
const msg = document.getElementById("formMsg");

form.addEventListener("submit", function(e){
    e.preventDefault();

    let nombre = document.getElementById("nombre").value.trim();
    let email = document.getElementById("email").value.trim();

    if(nombre.length < 2){
        showMsg("Ingresá un nombre válido");
        return;
    }

    if(!email.includes("@")){
        showMsg("Ingresá un email válido");
        return;
    }

    showMsg("Enviando mensaje... 🚀");

    setTimeout(()=>{
        showMsg("Mensaje enviado con éxito ✅");
        form.reset();
    }, 1500);
});

function showMsg(text){
    msg.innerText = text;
    msg.style.opacity = "1";
}