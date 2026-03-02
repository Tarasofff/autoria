export interface MainHistoryEntityRepository<HistoryEntity> {
  save(data: HistoryEntity): Promise<HistoryEntity | never>;
}
