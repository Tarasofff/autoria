export class BadRequestError extends Error {
  waitBeforeRequestMS: null | number = null;
  constructor(message: string) {
    super(message);
  }
}
