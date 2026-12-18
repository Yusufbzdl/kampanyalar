class StoreModel {
  final String id;
  final String name;
  final String slug;
  final String logoText;

  const StoreModel({
    required this.id,
    required this.name,
    required this.slug,
    required this.logoText,
  });

  factory StoreModel.fromJson(Map<String, dynamic> json) {
    return StoreModel(
      id: json['id'] as String,
      name: json['name'] as String,
      slug: json['slug'] as String,
      logoText: (json['logoText'] as String?) ?? 'ST',
    );
  }
}

class CategoryModel {
  final String id;
  final String name;

  const CategoryModel({required this.id, required this.name});

  factory CategoryModel.fromJson(Map<String, dynamic> json) {
    return CategoryModel(
      id: json['id'] as String,
      name: json['name'] as String,
    );
  }
}

class DealModel {
  final String id;
  final String storeId;
  final String categoryId;
  final String title;
  final String type;
  final String? couponCode;
  final String discountValue;
  final double? originalPrice;
  final double? salePrice;
  final String conditionsSummary;
  final String affiliateUrl;
  final String sourceType;
  final int successScore;
  final int workingVotes;
  final int failedVotes;
  final int expiredVotes;
  final String status;
  final String? fakeDiscountWarning;
  final List<String> requiredCards;
  final List<String> requiredMemberships;

  const DealModel({
    required this.id,
    required this.storeId,
    required this.categoryId,
    required this.title,
    required this.type,
    this.couponCode,
    required this.discountValue,
    this.originalPrice,
    this.salePrice,
    required this.conditionsSummary,
    required this.affiliateUrl,
    required this.sourceType,
    required this.successScore,
    required this.workingVotes,
    required this.failedVotes,
    required this.expiredVotes,
    required this.status,
    this.fakeDiscountWarning,
    this.requiredCards = const [],
    this.requiredMemberships = const [],
  });

  factory DealModel.fromJson(Map<String, dynamic> json) {
    return DealModel(
      id: json['id'] as String,
      storeId: json['store_id'] as String,
      categoryId: json['category_id'] as String,
      title: json['title'] as String,
      type: json['type'] as String,
      couponCode: json['coupon_code'] as String?,
      discountValue: json['discount_value'] as String,
      originalPrice: (json['original_price'] as num?)?.toDouble(),
      salePrice: (json['sale_price'] as num?)?.toDouble(),
      conditionsSummary: json['conditions_summary'] as String,
      affiliateUrl: json['affiliate_url'] as String,
      sourceType: (json['source_type'] as String?) ?? 'api',
      successScore: (json['success_score'] as num).toInt(),
      workingVotes: (json['working_votes'] as num?)?.toInt() ?? 0,
      failedVotes: (json['failed_votes'] as num?)?.toInt() ?? 0,
      expiredVotes: (json['expired_votes'] as num?)?.toInt() ?? 0,
      status: (json['status'] as String?) ?? 'active',
      fakeDiscountWarning: json['fake_discount_warning'] as String?,
      requiredCards: ((json['required_cards'] as List?) ?? []).cast<String>(),
      requiredMemberships:
          ((json['required_memberships'] as List?) ?? []).cast<String>(),
    );
  }
}

class UserAlertModel {
  final String id;
  final String keyword;
  final double? maxPrice;
  final String channel;

  const UserAlertModel({
    required this.id,
    required this.keyword,
    this.maxPrice,
    required this.channel,
  });

  factory UserAlertModel.fromJson(Map<String, dynamic> json) {
    return UserAlertModel(
      id: json['id'] as String,
      keyword: json['keyword'] as String,
      maxPrice: (json['max_price'] as num?)?.toDouble(),
      channel: (json['channel'] as String?) ?? 'push',
    );
  }
}
