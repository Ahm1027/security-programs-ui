export interface Program {
  program_name: string;
  start_date: Date;
  website: string;
  twitter_handle: string;
  asset_to_test: 'Mobile App' | 'Web';
  asset_id: string;
  asset_desc: string;
  bounty_elibible: 'Eligible' | 'Ineligible';
}
export interface Asset {
  type: 'Mobile App' | 'Web';
  identifier: string;
  description: string;
  bounty: 'Eligible' | 'Ineligible';
}