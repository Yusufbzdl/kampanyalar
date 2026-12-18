-- İndirim, Kupon ve Fırsat Platformu — PostgreSQL Veritabanı Şeması
-- Ürün Taslağı Bölüm 5: 5 Ana Tablo + Destekleyici Operasyonel Tablolar

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Mağazalar (stores)
CREATE TABLE stores (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(120) NOT NULL,
    slug VARCHAR(120) UNIQUE NOT NULL,
    logo_url TEXT,
    base_url TEXT NOT NULL,
    affiliate_network VARCHAR(60) NOT NULL, -- admitad | gelirortaklari | reklamaction | direct
    commission_rate NUMERIC(5,2) NOT NULL DEFAULT 0.00,
    is_featured BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Kategoriler
CREATE TABLE categories (
    id VARCHAR(60) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    slug VARCHAR(100) UNIQUE NOT NULL,
    icon VARCHAR(40) NOT NULL
);

-- Kullanıcılar & Topluluk Puanları
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    username VARCHAR(60) UNIQUE NOT NULL,
    email VARCHAR(180) UNIQUE NOT NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'member', -- member | moderator | admin
    is_premium BOOLEAN NOT NULL DEFAULT FALSE,
    points INTEGER NOT NULL DEFAULT 0,
    badges JSONB NOT NULL DEFAULT '[]'::jsonb,
    bank_cards JSONB NOT NULL DEFAULT '[]'::jsonb,
    memberships JSONB NOT NULL DEFAULT '[]'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Fırsatlar & Kuponlar (deals)
CREATE TABLE deals (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    store_id UUID NOT NULL REFERENCES stores(id) ON DELETE CASCADE,
    category_id VARCHAR(60) REFERENCES categories(id),
    title VARCHAR(255) NOT NULL,
    type VARCHAR(20) NOT NULL CHECK (type IN ('coupon', 'price_drop', 'campaign')),
    coupon_code VARCHAR(64),
    discount_value VARCHAR(64) NOT NULL,
    original_price NUMERIC(12,2),
    sale_price NUMERIC(12,2),
    conditions_summary TEXT NOT NULL,
    affiliate_url TEXT NOT NULL,
    source_type VARCHAR(20) NOT NULL CHECK (source_type IN ('api', 'scraper', 'email', 'user')),
    success_score INTEGER NOT NULL DEFAULT 85 CHECK (success_score BETWEEN 0 AND 100),
    expires_at TIMESTAMPTZ,
    status VARCHAR(20) NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'pending', 'archived', 'rejected')),
    is_sponsored BOOLEAN NOT NULL DEFAULT FALSE,
    is_error_fare BOOLEAN NOT NULL DEFAULT FALSE,
    required_cards JSONB NOT NULL DEFAULT '[]'::jsonb,
    required_memberships JSONB NOT NULL DEFAULT '[]'::jsonb,
    product_sku VARCHAR(120),
    click_count INTEGER NOT NULL DEFAULT 0,
    created_by UUID REFERENCES users(id),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_deals_store_status ON deals(store_id, status);
CREATE INDEX idx_deals_score ON deals(success_score DESC);
CREATE INDEX idx_deals_created ON deals(created_at DESC);

-- 3. Fiyat Geçmişi (price_history)
CREATE TABLE price_history (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_sku VARCHAR(120) NOT NULL,
    store_id UUID NOT NULL REFERENCES stores(id) ON DELETE CASCADE,
    price NUMERIC(12,2) NOT NULL,
    recorded_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_price_history_sku ON price_history(product_sku, store_id, recorded_at DESC);

-- 4. Kullanıcı Alarmları (user_alerts)
CREATE TABLE user_alerts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    keyword VARCHAR(140) NOT NULL,
    max_price NUMERIC(12,2),
    category_id VARCHAR(60) REFERENCES categories(id),
    store_id UUID REFERENCES stores(id),
    channel VARCHAR(20) NOT NULL DEFAULT 'push' CHECK (channel IN ('push', 'telegram', 'email')),
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Güven & Çalışma Oyları (votes)
CREATE TABLE votes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    deal_id UUID NOT NULL REFERENCES deals(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    is_working BOOLEAN NOT NULL,
    vote_type VARCHAR(20) NOT NULL DEFAULT 'working' CHECK (vote_type IN ('working', 'not_working', 'expired')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (deal_id, user_id)
);

-- Yorumlar
CREATE TABLE comments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    deal_id UUID NOT NULL REFERENCES deals(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id),
    author_name VARCHAR(80) NOT NULL,
    body TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Bot Takip & Sağlık Kayıtları
CREATE TABLE bot_runs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    store_id UUID NOT NULL REFERENCES stores(id) ON DELETE CASCADE,
    layer VARCHAR(20) NOT NULL CHECK (layer IN ('affiliate_api', 'web_scraper', 'newsletter_llm', 'dedup_ai')),
    status VARCHAR(20) NOT NULL CHECK (status IN ('running', 'healthy', 'blocked', 'error')),
    items_fetched INTEGER NOT NULL DEFAULT 0,
    error_message TEXT,
    last_run_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Affiliate Tıklama & Gelir Analitiği
CREATE TABLE click_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    deal_id UUID NOT NULL REFERENCES deals(id) ON DELETE CASCADE,
    store_id UUID NOT NULL REFERENCES stores(id) ON DELETE CASCADE,
    is_broken BOOLEAN NOT NULL DEFAULT FALSE,
    estimated_commission NUMERIC(10,2) NOT NULL DEFAULT 0.00,
    clicked_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
