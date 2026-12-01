/** Keeps a company's legal form on the same line as the start of its name. */
export function keepLegalFormWithName(value: string): string {
  return value.replace(
    /(^|[^\p{L}])(ООО|ПАО|ОАО|ЗАО|НАО|АНО|ФГУП|ГУП|МУП|АО|ИП|ГК)[\t \u00a0]+(?=[«„“"A-Za-zА-ЯЁа-яё])/gu,
    "$1$2\u00a0",
  );
}

/** Keeps short Russian prepositions, conjunctions and particles with the next word. */
export function keepRussianShortWords(value: string): string {
  const shortWord = /(^|[^\p{L}])(а|без|бы|в|во|да|для|до|же|за|и|из|к|как|ко|ли|на|над|не|ни|но|о|об|от|по|под|при|про|с|со|у|что)[\t ]+(?=[\p{L}\p{N}«„“"])/giu;
  let result = value;
  let next = result.replace(shortWord, "$1$2\u00a0");
  while (next !== result) {
    result = next;
    next = result.replace(shortWord, "$1$2\u00a0");
  }
  return result;
}

/** Also keeps longer prepositions with the following word in case articles. */
export function keepCaseTextTogether(value: string): string {
  const preposition = /(^|[^\p{L}])(ввиду|вдоль|вместо|вне|внутри|вокруг|вследствие|между|мимо|накануне|напротив|около|перед|после|посредством|против|ради|сверх|сквозь|согласно|среди|через)[\t \u2009\u202f]+(?=[\p{L}\p{N}«„“"])/giu;
  const text = value.replace(/[\u2009\u202f]/g, "\u00a0").replace(preposition, "$1$2\u00a0");
  return keepRussianShortWords(text);
}

export function formatCaseQuote(paragraphs: string[]): string[] {
  const first = paragraphs[0]?.trim();
  if (!first) return paragraphs;

  const hasOpeningQuote = first.startsWith("«");
  return paragraphs.map((paragraph, index) => {
    let text = paragraph.trim();
    if (index === 0 && !hasOpeningQuote) text = `«${text}`;
    if (index !== paragraphs.length - 1) return text;

    if (hasOpeningQuote) text = text.replace(/»\.?$/u, "").trimEnd();
    if (/[!?…]$|\.{3}$/u.test(text)) return `${text}»`;
    return `${text.replace(/\.$/u, "").trimEnd()}».`;
  });
}
