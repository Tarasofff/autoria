import { Visitor } from "../site/Visitor";

export interface VisitorAcceptor {
  accept(visitor: Visitor);
}
