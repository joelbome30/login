const SUPABASE_URL = "https://iurhxohyimnurmhgoaox.supabase.co";
const SUPABASE_KEY = "sb_publishable_6iS8mUg5jG9x0wswqnUsUw_7-b3Ei_j";
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

async function registro(email, password) {
    return supabaseClient.auth.signUp({ email, password });
}

async function login(email, password) {
    return supabaseClient.auth.signInWithPassword({ email, password });
}

async function cerrarSesion() {
    await supabaseClient.auth.signOut();
}

async function verInscripciones() {
    const inscripciones = await supabaseClient.from("Inscripciones").select();
    return inscripciones.data
}

async function inscribir(nombre, correo, telefono, clase) {
    await supabaseClient.from("Inscripciones").insert([
        {
            nombre,
            correo,
            telefono: telefono || null,
            curso_interes: clase,
        },
    ]);
}

const enlaceVista = document.querySelector(".enlace-vista");
const avatar = document.querySelector(".avatar");
const vistaPrivada = document.getElementById("vista-privada");

supabaseClient.auth.onAuthStateChange((_evento, sesion) => {
    const usuario = sesion?.user;

    if (enlaceVista) {
        enlaceVista.setAttribute("aria-disabled", String(!usuario));
        if (usuario) enlaceVista.href = "./vista.html";
        else enlaceVista.removeAttribute("href");
    }

    if (avatar) {
        avatar.setAttribute("aria-label", usuario ? "Perfil sin foto" : "Perfil sin sesión");
    }

    if (vistaPrivada) {
        vistaPrivada.hidden = !usuario;
        if (!usuario) window.location.replace("./login.html");
    }
});
