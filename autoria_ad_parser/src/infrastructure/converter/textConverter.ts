export class TextConverter {
  static stripTags(text: string) {
    if (typeof text === "string") {
      return text.replace(/(<([^>]+)>)/gi, "");
    }

    return text;
  }
}
