"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { webcrypto } = require("node:crypto");
const { readFileSync } = require("node:fs");
const vm = require("node:vm");
const { TextEncoder } = require("node:util");

function sistema() {
    const datos = new Map();
    const localStorage = { getItem: k => datos.get(k) ?? null, setItem: (k, v) => datos.set(k, String(v)) };
    const contexto = vm.createContext({ localStorage, crypto: webcrypto, TextEncoder, Uint8Array });
    vm.runInContext(readFileSync(require.resolve("../js/usuarios.js"), "utf8") + "\nglobalThis.sistemaUsuarios = Usuarios;", contexto);
    return { usuarios: contexto.sistemaUsuarios, datos };
}

test("usuarios conservan sesión, partida y finales por separado", async () => {
    const { usuarios } = sistema();
    await usuarios.registrar("Facu", "1234");
    usuarios.guardar("partida uno", true);
    usuarios.guardar("partida uno");
    assert.equal(usuarios.actual().completadas, 1);
    usuarios.salir();
    assert.equal(usuarios.actual(), null);
    await assert.rejects(usuarios.ingresar("Facu", "incorrecta"), /incorrectos/);
    await usuarios.registrar("Otra", "5678");
    assert.equal(usuarios.actual().completadas, 0);
    assert.equal(usuarios.actual().partida, null);
    usuarios.salir();
    await usuarios.ingresar("facu", "1234");
    assert.equal(usuarios.actual().partida, "partida uno");
    assert.equal(usuarios.actual().completadas, 1);
    await assert.rejects(usuarios.registrar("FACU", "1234"), /ya existe/);
});

test("rechaza nombres reservados y no guarda la contraseña en claro", async () => {
    const { usuarios, datos } = sistema();
    await assert.rejects(usuarios.registrar("__proto__", "1234"));
    await usuarios.registrar("jugador", "clave-de-prueba");
    assert.equal([...datos.values()][0].includes("clave-de-prueba"), false);
});
