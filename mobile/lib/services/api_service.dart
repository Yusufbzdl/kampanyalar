import 'dart:convert';
import 'dart:io' show Platform;
import 'package:flutter/foundation.dart' show kIsWeb;
import 'package:http/http.dart' as http;
import '../models/deal.dart';

class ApiService {
  static String get baseUrl {
    if (kIsWeb) return 'http://localhost:3005/api';
    if (Platform.isAndroid) return 'http://10.0.2.2:3005/api';
    return 'http://localhost:3005/api';
  }

  static Future<({List<DealModel> deals, List<StoreModel> stores, List<CategoryModel> categories})>
      fetchDeals() async {
    try {
      final res = await http
          .get(Uri.parse('$baseUrl/deals'))
          .timeout(const Duration(seconds: 4));
      if (res.statusCode == 200) {
        final json = jsonDecode(res.body) as Map<String, dynamic>;
        final deals = (json['deals'] as List)
            .map((e) => DealModel.fromJson(e as Map<String, dynamic>))
            .toList();
        final stores = (json['stores'] as List)
            .map((e) => StoreModel.fromJson(e as Map<String, dynamic>))
            .toList();
        final categories = (json['categories'] as List)
            .map((e) => CategoryModel.fromJson(e as Map<String, dynamic>))
            .toList();
        return (deals: deals, stores: stores, categories: categories);
      }
    } catch (_) {
      // Sunucuya erişilemezse yerleşik veriyle devam et
    }
    return _fallbackData();
  }

  static Future<int> syncLiveDeals() async {
    try {
      final res = await http
          .post(Uri.parse('$baseUrl/sync'))
          .timeout(const Duration(seconds: 6));
      if (res.statusCode == 200) {
        final json = jsonDecode(res.body) as Map<String, dynamic>;
        return (json['addedCount'] as num?)?.toInt() ?? 0;
      }
    } catch (_) {}
    return 0;
  }

  static Future<DealModel?> voteDeal(String dealId, String vote) async {
    try {
      final res = await http.post(
        Uri.parse('$baseUrl/deals/$dealId/vote'),
        headers: {'Content-Type': 'application/json'},
        body: jsonEncode({'vote': vote}),
      );
      if (res.statusCode == 200) {
        final json = jsonDecode(res.body) as Map<String, dynamic>;
        return DealModel.fromJson(json['deal'] as Map<String, dynamic>);
      }
    } catch (_) {}
    return null;
  }

  static Future<void> trackClick(String dealId) async {
    try {
      await http.post(Uri.parse('$baseUrl/deals/$dealId/click'));
    } catch (_) {}
  }

  static Future<List<UserAlertModel>> fetchAlerts() async {
    try {
      final res = await http.get(Uri.parse('$baseUrl/alerts'));
      if (res.statusCode == 200) {
        final json = jsonDecode(res.body) as Map<String, dynamic>;
        return (json['alerts'] as List)
            .map((e) => UserAlertModel.fromJson(e as Map<String, dynamic>))
            .toList();
      }
    } catch (_) {}
    return const [
      UserAlertModel(id: 'al-1', keyword: 'Sony WH-1000XM5', maxPrice: 11000, channel: 'push'),
    ];
  }

  static Future<UserAlertModel?> createAlert({
    required String keyword,
    double? maxPrice,
    required String channel,
  }) async {
    try {
      final res = await http.post(
        Uri.parse('$baseUrl/alerts'),
        headers: {'Content-Type': 'application/json'},
        body: jsonEncode({
          'keyword': keyword,
          'max_price': maxPrice,
          'channel': channel,
        }),
      );
      if (res.statusCode == 201) {
        final json = jsonDecode(res.body) as Map<String, dynamic>;
        return UserAlertModel.fromJson(json['alert'] as Map<String, dynamic>);
      }
    } catch (_) {}
    return UserAlertModel(
      id: 'local-${DateTime.now().millisecondsSinceEpoch}',
      keyword: keyword,
      maxPrice: maxPrice,
      channel: channel,
    );
  }

  static Future<void> deleteAlert(String id) async {
    try {
      await http.delete(Uri.parse('$baseUrl/alerts?id=$id'));
    } catch (_) {}
  }

  static ({List<DealModel> deals, List<StoreModel> stores, List<CategoryModel> categories})
      _fallbackData() {
    const stores = [
      StoreModel(id: 'st-trendyol', name: 'Trendyol', slug: 'trendyol', logoText: 'TY'),
      StoreModel(id: 'st-amazon', name: 'Amazon Türkiye', slug: 'amazon-tr', logoText: 'AMZ'),
      StoreModel(id: 'st-ikea', name: 'IKEA Türkiye', slug: 'ikea-tr', logoText: 'IKEA'),
      StoreModel(id: 'st-getir', name: 'Getir', slug: 'getir', logoText: 'GT'),
    ];
    const categories = [
      CategoryModel(id: 'teknoloji', name: 'Teknoloji'),
      CategoryModel(id: 'giyim', name: 'Giyim & Moda'),
      CategoryModel(id: 'ev-esya', name: 'Ev, Eşya & Yaşam'),
      CategoryModel(id: 'yemek', name: 'Yemek'),
      CategoryModel(id: 'market', name: 'Market & Süpermarket'),
      CategoryModel(id: 'seyahat', name: 'Seyahat & Bilet'),
      CategoryModel(id: 'oyun', name: 'Oyun & Epin'),
      CategoryModel(id: 'finans', name: 'Finans & Banka'),
    ];
    const deals = [
      DealModel(
        id: 'dl-101',
        storeId: 'st-amazon',
        categoryId: 'teknoloji',
        title: 'Sony WH-1000XM5 Kablosuz ANC Kulaklık — 6 Ayın En Düşüğü',
        type: 'price_drop',
        discountValue: '%32 İndirim',
        originalPrice: 14999,
        salePrice: 10199,
        conditionsSummary: 'Amazon Prime üyelerine özel kargo bedava.',
        affiliateUrl: 'https://www.amazon.com.tr/s?k=Sony+WH-1000XM5',
        sourceType: 'api',
        successScore: 96,
        workingVotes: 142,
        failedVotes: 4,
        expiredVotes: 2,
        status: 'active',
      ),
      DealModel(
        id: 'dl-102',
        storeId: 'st-trendyol',
        categoryId: 'giyim',
        title: 'Trendyol Sepette Net 300 TL İndirim Kuponu',
        type: 'coupon',
        couponCode: 'SEPETTE300',
        discountValue: '300 TL İndirim',
        originalPrice: 1500,
        salePrice: 1200,
        conditionsSummary: 'Min. 1.500 TL alışverişte, sadece mobil uygulamada geçerli.',
        affiliateUrl: 'https://www.trendyol.com/kampanyalar',
        sourceType: 'email',
        successScore: 91,
        workingVotes: 88,
        failedVotes: 6,
        expiredVotes: 3,
        status: 'active',
      ),
    ];
    return (deals: deals, stores: stores, categories: categories);
  }
}
