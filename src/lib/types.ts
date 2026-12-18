export type DealType = "coupon" | "price_drop" | "campaign";
export type SourceType = "api" | "scraper" | "email" | "user";
export type DealStatus = "active" | "pending" | "archived" | "rejected";
export type VoteChoice = "working" | "not_working" | "expired";

export interface Store {
  id: string;
  name: string;
  slug: string;
  logoText: string;
  accentColor: string;
  base_url: string;
  affiliate_network: "Admitad" | "Gelirortaklari" | "ReklamAction" | "Doğrudan";
  commission_rate: number;
  freeShippingCode?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
}

export interface PricePoint {
  date: string;
  price: number;
}

export interface CommentItem {
  id: string;
  deal_id: string;
  author_name: string;
  body: string;
  created_at: string;
}

export interface Deal {
  id: string;
  store_id: string;
  category_id: string;
  title: string;
  type: DealType;
  coupon_code: string | null;
  discount_value: string;
  original_price: number | null;
  sale_price: number | null;
  conditions_summary: string;
  affiliate_url: string;
  source_type: SourceType;
  success_score: number;
  working_votes: number;
  failed_votes: number;
  expired_votes: number;
  expires_at: string | null;
  status: DealStatus;
  is_sponsored: boolean;
  is_error_fare: boolean;
  is_broken_link?: boolean;
  required_cards: string[];
  required_memberships: string[];
  product_sku: string | null;
  price_history: PricePoint[];
  fake_discount_warning?: string | null;
  click_count: number;
  created_at: string;
  comments: CommentItem[];
}

export interface UserAlert {
  id: string;
  keyword: string;
  max_price: number | null;
  category_id: string | null;
  store_id: string | null;
  channel: "push" | "telegram" | "email";
  is_active: boolean;
  created_at: string;
}

export interface BotRun {
  id: string;
  store_id: string;
  store_name: string;
  layer: "affiliate_api" | "web_scraper" | "newsletter_llm" | "dedup_ai";
  status: "healthy" | "blocked" | "error" | "running";
  items_fetched: number;
  error_message: string | null;
  last_run_at: string;
}

export interface LeaderboardUser {
  id: string;
  username: string;
  points: number;
  verified_deals: number;
  helpful_comments: number;
  badge: string;
}

export interface DatabaseState {
  stores: Store[];
  categories: Category[];
  deals: Deal[];
  alerts: UserAlert[];
  botRuns: BotRun[];
  leaderboard: LeaderboardUser[];
}
