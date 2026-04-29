export interface IGUser {
  id: string;
  username: string;
  fullName: string;
  profilePicUrl: string;
  isPrivate: boolean;
  isVerified: boolean;
  biography: string;
  externalUrl?: string;
  followerCount: number;
  followingCount: number;
}

export enum ExportType {
  CSV = 'CSV',
  JSON = 'JSON',
  EXCEL = 'EXCEL',
}

export enum ScrapeStatus {
  IDLE = 'IDLE',
  SCRAPING = 'SCRAPING',
  COMPLETED = 'COMPLETED',
  ERROR = 'ERROR',
}
