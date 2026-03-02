export const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const stripTags = (text: string) => {
  if (typeof text === 'string') {
    return text.replace(/(<([^>]+)>)/gi, '');
  }

  return text;
};
