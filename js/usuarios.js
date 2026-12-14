"use strict";

// Cuentas locales para la actividad: no sustituyen un servidor de autenticación.
const Usuarios = (() => {
    const CLAVE = "no-one-is-innocent-usuarios-v1";
    function leer() {
        const raw = localStorage.getItem(CLAVE);
        if (!raw) return { version: 1, usuarios: {}, sesion: null };
        const datos = JSON.parse(raw);
        if (datos.version !== 1 || !datos.usuarios || typeof datos.usuarios !== "object") throw new Error("No se pudieron leer los usuarios guardados.");
        return datos;
    }
    function escribir(datos) { localStorage.setItem(CLAVE, JSON.stringify(datos)); }
    function normalizar(nombre) { return nombre.trim().toLocaleLowerCase("es"); }
    function validar(nombre, clave) {
        if (nombre.trim().length < 3 || nombre.trim().length > 24) throw new Error("El usuario debe tener entre 3 y 24 caracteres.");
        if (!/^[\p{L}\p{N}_-]+$/u.test(nombre.trim()) || ["__proto__", "constructor", "prototype"].includes(normalizar(nombre))) throw new Error("Usá letras, números, guion o guion bajo para el usuario.");
        if (clave.length < 4 || clave.length > 100) throw new Error("La contraseña debe tener entre 4 y 100 caracteres.");
    }
    async function derivar(clave, sal) {
        if (!globalThis.crypto?.subtle) throw new Error("Este navegador no permite crear la contraseña local. Abrí el juego en HTTPS o localhost.");
        const encoder = new TextEncoder();
        const material = await crypto.subtle.importKey("raw", encoder.encode(clave), "PBKDF2", false, ["deriveBits"]);
        const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt: encoder.encode(sal), iterations: 100000, hash: "SHA-256" }, material, 256);
        return Array.from(new Uint8Array(bits), b => b.toString(16).padStart(2, "0")).join("");
    }
    async function registrar(nombre, clave) {
        validar(nombre, clave);
        const id = normalizar(nombre);
        const sal = Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2, "0")).join("");
        const hash = await derivar(clave, sal);
        const datos = leer();
        if (Object.hasOwn(datos.usuarios, id)) throw new Error("Ese usuario ya existe en este navegador.");
        datos.usuarios[id] = { nombre: nombre.trim(), sal, hash, completadas: 0, partida: null };
        datos.sesion = id;
        escribir(datos);
        return datos.usuarios[id];
    }
    async function ingresar(nombre, clave) {
        const id = normalizar(nombre);
        const datos = leer();
        const usuario = Object.hasOwn(datos.usuarios, id) ? datos.usuarios[id] : null;
        if (!usuario || await derivar(clave, usuario.sal) !== usuario.hash) throw new Error("Usuario o contraseña incorrectos.");
        datos.sesion = id;
        escribir(datos);
        return usuario;
    }
    function actual() {
        const datos = leer();
        return datos.sesion && Object.hasOwn(datos.usuarios, datos.sesion) ? datos.usuarios[datos.sesion] : null;
    }
    function salir() { const datos = leer(); datos.sesion = null; escribir(datos); }
    function guardar(partida, completada = false) {
        const datos = leer();
        if (!datos.sesion || !Object.hasOwn(datos.usuarios, datos.sesion)) throw new Error("Iniciá sesión para guardar la partida.");
        const usuario = datos.usuarios[datos.sesion];
        usuario.partida = partida;
        if (completada) usuario.completadas = (usuario.completadas || 0) + 1;
        escribir(datos);
        return usuario;
    }
    return { registrar, ingresar, actual, salir, guardar };
})();
