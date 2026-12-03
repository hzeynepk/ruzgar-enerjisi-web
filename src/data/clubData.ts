export type TabKey =
  | "biz-kimiz"
  | "ekip"
  | "racing-aeolus"
  | "arsiv"
  | "takvim"
  | "sponsorlar";

export interface SponsorItem {
  id: string;
  name: string;
  tier: "Ana Sponsor" | "Altın Sponsor" | "Gümüş Sponsor" | "Destekçi";
  category: string;
  description: string;
  logoUrl?: string;
  website?: string;
}