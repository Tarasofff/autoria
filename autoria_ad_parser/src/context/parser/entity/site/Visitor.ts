import { TelegramLogger } from "../../../../infrastructure/logger/telegramLogger";

export abstract class Visitor {
  //Entity
  visitEntity(acceptor: any): void {
    const propertyNames = Object.getOwnPropertyNames(this);
    for (let i = 0; i < propertyNames.length; i++) {
      if (
        acceptor[propertyNames[i]] !== null &&
        acceptor[propertyNames[i]] !== undefined &&
        (this[propertyNames[i]] === undefined ||
          this[propertyNames[i]] === null)
      ) {
        // TelegramService.sendMessage(`Trying to override not empty field ${propertyNames[i]} to empty.`);
        continue;
        // if (acceptor[propertyNames[i]] && !this[propertyNames[i]]) {
        // throw new ClearNotEmptyFieldError(`Trying to override not empty field ${propertyNames[i]} to empty`);
      }
      acceptor[propertyNames[i]] = this[propertyNames[i]];
      if (typeof acceptor[propertyNames[i]] === "number") {
        if (acceptor[propertyNames[i]] > 2147483647) {
          acceptor[propertyNames[i]] = -1;
        }
      }
    }
  }
}
