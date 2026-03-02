export interface CarAuctionData {
  result: boolean;
  error: string;
  data: {
    iaai: string[];
    copart: string[];
  };
}
