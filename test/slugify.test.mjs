import test from "node:test";
import assert from "node:assert/strict";
import { slugify, removeAccents, isSlug } from "../dist/index.js";

test("acentos e cedilha", () => {
  assert.equal(slugify("Café com Pão de Açúcar"), "cafe-com-pao-de-acucar");
  assert.equal(slugify("Olá, Mundo!"), "ola-mundo");
  assert.equal(slugify("Programação em Ação"), "programacao-em-acao");
});

test("removeAccents", () => {
  assert.equal(removeAccents("áàâãäå"), "aaaaaa");
  assert.equal(removeAccents("Çç"), "Cc");
  assert.equal(removeAccents("éêë"), "eee");
});

test("separador customizado", () => {
  assert.equal(slugify("Olá Mundo", { separator: "_" }), "ola_mundo");
  assert.equal(slugify("Olá Mundo", { separator: "" }), "olamundo");
});

test("preserva maiúsculas quando lowercase=false", () => {
  assert.equal(slugify("Olá Mundo", { lowercase: false }), "Ola-Mundo");
});

test("stopwords", () => {
  assert.equal(
    slugify("O Guia do Pão de Açúcar", { removeStopwords: true }),
    "guia-pao-acucar"
  );
});

test("maxLength corta e não termina em separador", () => {
  const slug = slugify("Como fazer bolo de cenoura", { maxLength: 12 });
  assert.ok(slug.length <= 12);
  assert.doesNotMatch(slug, /-$/);
});

test("textos só com símbolos viram vazio", () => {
  assert.equal(slugify("!!!@@@###"), "");
});

test("isSlug", () => {
  assert.equal(isSlug("cafe-com-pao"), true);
  assert.equal(isSlug("Cafe Com Pão"), false);
  assert.equal(isSlug("cafe--com"), false);
});

test("entrada vazia", () => {
  assert.equal(slugify(""), "");
  assert.equal(slugify("   "), "");
});
