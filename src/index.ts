/**
 * slugify-br — gera slugs limpos a partir de textos em português brasileiro.
 * Remove acentos, trata cedilha, normaliza símbolos e suporta stopwords.
 * Sem dependências.
 */

export interface SlugifyOptions {
  /** Separador entre palavras (padrão: "-"). */
  separator?: string;
  /** Converte para minúsculas (padrão: true). */
  lowercase?: boolean;
  /** Remove palavras comuns (stopwords) do texto (padrão: false). */
  removeStopwords?: boolean;
  /** Limite máximo de caracteres do slug (padrão: sem limite). */
  maxLength?: number;
}

/** Stopwords comuns do português brasileiro. */
export const STOPWORDS: ReadonlySet<string> = new Set([
  "a", "o", "as", "os", "um", "uma", "uns", "umas",
  "de", "da", "do", "das", "dos", "em", "na", "no", "nas", "nos",
  "por", "para", "pra", "com", "sem", "sob", "sobre", "entre",
  "e", "ou", "mas", "que", "se", "como", "quando", "onde",
  "ao", "aos", "à", "às", "pelo", "pela", "pelos", "pelas",
  "este", "esta", "estes", "estas", "esse", "essa", "esses", "essas",
  "isso", "isto", "aquele", "aquela", "aquilo",
  "eu", "tu", "ele", "ela", "nós", "vós", "eles", "elas",
  "meu", "minha", "seu", "sua", "nosso", "nossa",
  "é", "são", "foi", "ser", "estar", "ter", "há",
]);

/**
 * Remove acentos e diacríticos, preservando a letra base.
 * Trata também o cedilha (ç → c) e o til (ã → a).
 */
export function removeAccents(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ç/gi, (m) => (m === "Ç" ? "C" : "c"));
}

/**
 * Gera um slug a partir de um texto.
 *
 * @example
 * slugify("Café com Pão de Açúcar") // "cafe-com-pao-de-acucar"
 * slugify("Olá, Mundo!", { separator: "_" }) // "ola_mundo"
 */
export function slugify(input: string, options: SlugifyOptions = {}): string {
  const {
    separator = "-",
    lowercase = true,
    removeStopwords = false,
    maxLength,
  } = options;

  let text = removeAccents(String(input ?? "").trim());

  if (lowercase) text = text.toLowerCase();

  // Troca qualquer caractere que não seja letra/número por espaço.
  text = text.replace(/[^a-z0-9]+/gi, " ").trim();

  let words = text.split(/\s+/).filter(Boolean);

  if (removeStopwords) {
    const filtered = words.filter((w) => !STOPWORDS.has(w.toLowerCase()));
    // Não deixa o slug ficar vazio se tudo for stopword.
    if (filtered.length > 0) words = filtered;
  }

  let slug = words.join(separator);

  if (maxLength && maxLength > 0 && slug.length > maxLength) {
    slug = slug.slice(0, maxLength);
    // Evita terminar no meio de um separador.
    const escaped = separator.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    slug = slug.replace(new RegExp(`${escaped}+$`), "");
  }

  return slug;
}

/** Verifica se um texto já está no formato de slug. */
export function isSlug(text: string): boolean {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(text);
}
