export interface MainEntityRepository<Entity> {
  getByApiIdentifier(identifier: number): Promise<Entity | undefined | never>;
  save(data: Entity): Promise<Entity | never>;
}
