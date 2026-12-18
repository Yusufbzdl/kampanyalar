"""
Hibrit Veri Toplama & Doğrulama Motoru (Python Mikroservis İskeleti)
4 Katmanlı Mimari:
  1. Affiliate Ağları ve Resmi API Entegrasyonları (Admitad, Gelirortaklari, ReklamAction)
  2. Akıllı Web Scraper (Playwright + Scrapy + Rotating Proxy + UA Rotation + Rate Limit)
  3. E-posta ve Bülten Yakalayıcı (Newsletter Parser + LLM Ayrıştırıcı)
  4. Yapay Zeka Doğrulama, Tekilleştirme (Embedding/SKU) ve Başarı Skoru (<%30 arşiv)
"""

from __future__ import annotations

import hashlib
import os
import random
from dataclasses import dataclass
from datetime import datetime, timezone
from typing import Literal

SourceType = Literal["api", "scraper", "email", "user"]


@dataclass
class RawDeal:
    store_slug: str
    title: str
    deal_type: Literal["coupon", "price_drop", "campaign"]
    coupon_code: str | None
    discount_value: str
    original_price: float | None
    sale_price: float | None
    conditions_raw: str
    affiliate_url: str
    source_type: SourceType
    product_sku: str | None = None


class HybridCollector:
    USER_AGENTS = [
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36",
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Safari/605.1.15",
    ]

    def __init__(self) -> None:
        self.proxy_pool = os.getenv("ROTATING_PROXY_POOL", "").split(",")

    def fetch_affiliate_feeds(self) -> list[RawDeal]:
        """Katman 1: Saatlik XML/JSON affiliate feed çekimi."""
        return []

    async def run_smart_scraper(self, target_url: str) -> list[RawDeal]:
        """Katman 2: Playwright / Scrapy ile anti-bot uyumlu sayfa tarama."""
        _ua = random.choice(self.USER_AGENTS)
        _proxy = random.choice(self.proxy_pool) if self.proxy_pool and self.proxy_pool[0] else None
        return []

    def parse_newsletter_with_llm(self, email_html: str) -> dict:
        """Katman 3: Bülten e-postalarından kupon kodu, şart ve son tarih çıkarma."""
        return {
            "coupon_code": None,
            "conditions_summary": "LLM ayrıştırması için GEMINI_API_KEY yapılandırın.",
            "parsed_at": datetime.now(timezone.utc).isoformat(),
        }

    def deduplicate_fingerprint(self, deal: RawDeal) -> str:
        """Katman 4: URL, SKU ve başlık normalizasyonu ile tekilleştirme imzası."""
        normalized = f"{deal.store_slug}:{deal.product_sku or ''}:{deal.title.lower().strip()}"
        return hashlib.sha256(normalized.encode("utf-8")).hexdigest()

    @staticmethod
    def compute_success_score(working_votes: int, failed_votes: int, expired_votes: int) -> tuple[int, str]:
        """Başarı skoru (%0-%100) hesaplar; %30 altı otomatik arşivlenir."""
        total = working_votes + failed_votes + expired_votes
        if total == 0:
            return 85, "active"
        score = round((working_votes / total) * 100)
        status = "archived" if score < 30 else "active"
        return score, status
