/**
 * Smart Upsell Engine
 *
 * This module analyzes guest history and context to generate personalized
 * upsell recommendations. It uses a rule-based system with scoring to
 * rank and prioritize offers.
 */

import {
  type UpsellRecommendation,
  type UpsellContext,
  type UpsellRuleConditions,
  type PurchaseWithProduct,
  type GuestWithRelations,
  ProductCategory,
  GuestTier,
} from '@/types'

// ============================================================================
// Configuration
// ============================================================================

const CONFIDENCE_WEIGHTS = {
  purchaseHistory: 0.35,
  guestTier: 0.15,
  stayLength: 0.15,
  tagMatch: 0.20,
  recency: 0.15,
} as const

const CATEGORY_AFFINITY_MAP: Record<ProductCategory, ProductCategory[]> = {
  SPA: ['SPA', 'AMENITY', 'PACKAGE'],
  DINING: ['DINING', 'AMENITY'],
  EXPERIENCE: ['EXPERIENCE', 'TRANSPORTATION', 'PACKAGE'],
  ROOM_UPGRADE: ['ROOM_UPGRADE', 'AMENITY', 'LATE_CHECKOUT'],
  LATE_CHECKOUT: ['LATE_CHECKOUT', 'EARLY_CHECKIN', 'ROOM_UPGRADE'],
  EARLY_CHECKIN: ['EARLY_CHECKIN', 'LATE_CHECKOUT', 'TRANSPORTATION'],
  TRANSPORTATION: ['TRANSPORTATION', 'EXPERIENCE'],
  AMENITY: ['AMENITY', 'ROOM_UPGRADE', 'SPA'],
  PACKAGE: ['PACKAGE', 'SPA', 'EXPERIENCE'],
  OTHER: ['OTHER'],
}

// ============================================================================
// Core Engine
// ============================================================================

export interface UpsellProduct {
  id: string
  sku: string
  name: string
  description: string | null
  shortDesc: string | null
  category: ProductCategory
  price: number
  image: string | null
  upsellPriority: number
  upsellTriggers: UpsellRuleConditions | null
}

export interface UpsellRule {
  id: string
  name: string
  conditions: UpsellRuleConditions
  targetProduct: UpsellProduct
  priority: number
  discountPercent: number | null
}

/**
 * Main entry point for generating upsell recommendations
 */
export async function generateUpsellRecommendations(
  context: UpsellContext,
  products: UpsellProduct[],
  rules: UpsellRule[],
  limit: number = 5
): Promise<UpsellRecommendation[]> {
  const recommendations: UpsellRecommendation[] = []

  // 1. Apply explicit rules first
  const ruleBasedRecs = applyUpsellRules(context, rules)
  recommendations.push(...ruleBasedRecs)

  // 2. Generate affinity-based recommendations
  const affinityRecs = generateAffinityRecommendations(context, products)
  recommendations.push(...affinityRecs)

  // 3. Generate tier-based recommendations
  const tierRecs = generateTierRecommendations(context, products)
  recommendations.push(...tierRecs)

  // 4. Deduplicate, score, and rank
  const dedupedRecs = deduplicateRecommendations(recommendations)
  const scoredRecs = scoreAndRankRecommendations(dedupedRecs, context)

  // 5. Return top N
  return scoredRecs.slice(0, limit)
}

// ============================================================================
// Rule-Based Recommendations
// ============================================================================

function applyUpsellRules(
  context: UpsellContext,
  rules: UpsellRule[]
): UpsellRecommendation[] {
  const recommendations: UpsellRecommendation[] = []

  for (const rule of rules) {
    const match = evaluateRuleConditions(rule.conditions, context)

    if (match.matches) {
      const discountPercent = rule.discountPercent ?? 0
      const originalPrice = Number(rule.targetProduct.price)
      const recommendedPrice = originalPrice * (1 - discountPercent / 100)

      recommendations.push({
        id: `rule-${rule.id}`,
        productId: rule.targetProduct.id,
        productName: rule.targetProduct.name,
        productImage: rule.targetProduct.image,
        category: rule.targetProduct.category,
        description: rule.targetProduct.shortDesc || rule.targetProduct.description || '',
        originalPrice,
        recommendedPrice,
        discountPercent,
        confidence: match.confidence,
        reason: match.reason,
        ruleId: rule.id,
        triggers: match.triggers,
      })
    }
  }

  return recommendations
}

interface RuleMatchResult {
  matches: boolean
  confidence: number
  reason: string
  triggers: string[]
}

function evaluateRuleConditions(
  conditions: UpsellRuleConditions,
  context: UpsellContext
): RuleMatchResult {
  const triggers: string[] = []
  let matchScore = 0
  let totalConditions = 0

  // Check previous purchases
  if (conditions.previousPurchases && conditions.previousPurchases.length > 0) {
    totalConditions++
    const purchasedSkus = context.purchaseHistory.map(p => p.product.id)
    const purchasedCategories = context.purchaseHistory.map(p => p.product.category)

    const hasMatch = conditions.previousPurchases.some(
      req => purchasedSkus.includes(req) || purchasedCategories.includes(req as ProductCategory)
    )

    if (hasMatch) {
      matchScore++
      triggers.push('Previous purchase pattern match')
    }
  }

  // Check minimum nights
  if (conditions.minNights !== undefined && context.currentReservation) {
    totalConditions++
    if (context.currentReservation.nights >= conditions.minNights) {
      matchScore++
      triggers.push(`Stay of ${context.currentReservation.nights}+ nights`)
    }
  }

  // Check guest tier
  if (conditions.guestTier && conditions.guestTier.length > 0) {
    totalConditions++
    if (conditions.guestTier.includes(context.guest.tier)) {
      matchScore++
      triggers.push(`${context.guest.tier} tier guest`)
    }
  }

  // Check tags
  if (conditions.tags && conditions.tags.length > 0) {
    totalConditions++
    const guestTags = context.tags.map(t => t.toLowerCase())
    const hasTagMatch = conditions.tags.some(t => guestTags.includes(t.toLowerCase()))

    if (hasTagMatch) {
      matchScore++
      triggers.push('Guest tag match')
    }
  }

  // Check total spend
  if (conditions.totalSpendMin !== undefined) {
    totalConditions++
    if (Number(context.guest.totalSpend) >= conditions.totalSpendMin) {
      matchScore++
      triggers.push(`High-value guest ($${context.guest.totalSpend}+ spend)`)
    }
  }

  // Check repeat guest
  if (conditions.repeatGuest !== undefined) {
    totalConditions++
    const isRepeat = context.guest.totalStays > 1
    if (conditions.repeatGuest === isRepeat) {
      matchScore++
      triggers.push(isRepeat ? 'Returning guest' : 'First-time guest')
    }
  }

  const matches = totalConditions > 0 && matchScore === totalConditions
  const confidence = totalConditions > 0 ? matchScore / totalConditions : 0

  return {
    matches,
    confidence,
    reason: generateReasonText(triggers),
    triggers,
  }
}

// ============================================================================
// Affinity-Based Recommendations
// ============================================================================

function generateAffinityRecommendations(
  context: UpsellContext,
  products: UpsellProduct[]
): UpsellRecommendation[] {
  const recommendations: UpsellRecommendation[] = []

  // Analyze purchase history to find preferred categories
  const categorySpend = analyzeCategorySpend(context.purchaseHistory)
  const topCategories = Object.entries(categorySpend)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 3)
    .map(([cat]) => cat as ProductCategory)

  // Find related products in affinity categories
  for (const topCategory of topCategories) {
    const affinityCategories = CATEGORY_AFFINITY_MAP[topCategory] || []

    const relatedProducts = products.filter(p =>
      affinityCategories.includes(p.category) &&
      !hasAlreadyPurchased(context.purchaseHistory, p.id)
    )

    for (const product of relatedProducts.slice(0, 2)) {
      const confidence = calculateAffinityConfidence(
        product.category,
        topCategory,
        categorySpend
      )

      recommendations.push({
        id: `affinity-${product.id}`,
        productId: product.id,
        productName: product.name,
        productImage: product.image,
        category: product.category,
        description: product.shortDesc || product.description || '',
        originalPrice: Number(product.price),
        recommendedPrice: Number(product.price),
        discountPercent: null,
        confidence,
        reason: `Based on your interest in ${formatCategory(topCategory)}`,
        ruleId: null,
        triggers: [`Purchased ${formatCategory(topCategory)} items previously`],
      })
    }
  }

  return recommendations
}

function analyzeCategorySpend(
  purchases: PurchaseWithProduct[]
): Record<ProductCategory, number> {
  const categorySpend: Record<string, number> = {}

  for (const purchase of purchases) {
    const category = purchase.product.category
    categorySpend[category] = (categorySpend[category] || 0) + Number(purchase.totalPrice)
  }

  return categorySpend as Record<ProductCategory, number>
}

function calculateAffinityConfidence(
  productCategory: ProductCategory,
  preferredCategory: ProductCategory,
  categorySpend: Record<ProductCategory, number>
): number {
  const totalSpend = Object.values(categorySpend).reduce((a, b) => a + b, 0)
  if (totalSpend === 0) return 0.3

  const categoryShare = (categorySpend[preferredCategory] || 0) / totalSpend
  const isExactMatch = productCategory === preferredCategory

  return Math.min(0.95, 0.4 + (categoryShare * 0.4) + (isExactMatch ? 0.2 : 0))
}

// ============================================================================
// Tier-Based Recommendations
// ============================================================================

function generateTierRecommendations(
  context: UpsellContext,
  products: UpsellProduct[]
): UpsellRecommendation[] {
  const recommendations: UpsellRecommendation[] = []
  const tier = context.guest.tier

  // High-tier guests get premium recommendations
  if (tier === GuestTier.GOLD || tier === GuestTier.PLATINUM || tier === GuestTier.DIAMOND) {
    const premiumProducts = products
      .filter(p =>
        (p.category === ProductCategory.PACKAGE ||
         p.category === ProductCategory.ROOM_UPGRADE ||
         p.category === ProductCategory.EXPERIENCE) &&
        !hasAlreadyPurchased(context.purchaseHistory, p.id)
      )
      .sort((a, b) => Number(b.price) - Number(a.price))
      .slice(0, 2)

    for (const product of premiumProducts) {
      const tierDiscount = getTierDiscount(tier)
      const originalPrice = Number(product.price)
      const recommendedPrice = originalPrice * (1 - tierDiscount / 100)

      recommendations.push({
        id: `tier-${product.id}`,
        productId: product.id,
        productName: product.name,
        productImage: product.image,
        category: product.category,
        description: product.shortDesc || product.description || '',
        originalPrice,
        recommendedPrice,
        discountPercent: tierDiscount,
        confidence: 0.7,
        reason: `Exclusive ${tier} member offer`,
        ruleId: null,
        triggers: [`${tier} tier benefits`],
      })
    }
  }

  return recommendations
}

function getTierDiscount(tier: GuestTier): number {
  switch (tier) {
    case GuestTier.DIAMOND: return 20
    case GuestTier.PLATINUM: return 15
    case GuestTier.GOLD: return 10
    default: return 0
  }
}

// ============================================================================
// Scoring & Ranking
// ============================================================================

function scoreAndRankRecommendations(
  recommendations: UpsellRecommendation[],
  context: UpsellContext
): UpsellRecommendation[] {
  return recommendations
    .map(rec => ({
      ...rec,
      confidence: calculateFinalScore(rec, context),
    }))
    .sort((a, b) => b.confidence - a.confidence)
}

function calculateFinalScore(
  rec: UpsellRecommendation,
  context: UpsellContext
): number {
  let score = rec.confidence

  // Boost rule-based recommendations
  if (rec.ruleId) {
    score *= 1.2
  }

  // Boost based on guest tier
  const tierMultiplier = getTierScoreMultiplier(context.guest.tier)
  score *= tierMultiplier

  // Boost discounted items slightly
  if (rec.discountPercent && rec.discountPercent > 0) {
    score *= 1.1
  }

  // Cap at 0.99 to leave room for perfect matches
  return Math.min(0.99, score)
}

function getTierScoreMultiplier(tier: GuestTier): number {
  switch (tier) {
    case GuestTier.DIAMOND: return 1.15
    case GuestTier.PLATINUM: return 1.10
    case GuestTier.GOLD: return 1.05
    default: return 1.0
  }
}

// ============================================================================
// Utility Functions
// ============================================================================

function deduplicateRecommendations(
  recommendations: UpsellRecommendation[]
): UpsellRecommendation[] {
  const seen = new Map<string, UpsellRecommendation>()

  for (const rec of recommendations) {
    const existing = seen.get(rec.productId)
    if (!existing || rec.confidence > existing.confidence) {
      seen.set(rec.productId, rec)
    }
  }

  return Array.from(seen.values())
}

function hasAlreadyPurchased(
  purchases: PurchaseWithProduct[],
  productId: string
): boolean {
  return purchases.some(p => p.product.id === productId)
}

function generateReasonText(triggers: string[]): string {
  if (triggers.length === 0) return 'Recommended for you'
  if (triggers.length === 1) return triggers[0]
  return `${triggers[0]} and ${triggers.length - 1} more factor${triggers.length > 2 ? 's' : ''}`
}

function formatCategory(category: ProductCategory): string {
  const categoryNames: Record<ProductCategory, string> = {
    SPA: 'Spa & Wellness',
    DINING: 'Dining',
    EXPERIENCE: 'Experiences',
    ROOM_UPGRADE: 'Room Upgrades',
    LATE_CHECKOUT: 'Late Checkout',
    EARLY_CHECKIN: 'Early Check-in',
    TRANSPORTATION: 'Transportation',
    AMENITY: 'Amenities',
    PACKAGE: 'Packages',
    OTHER: 'Other',
  }
  return categoryNames[category] || category
}

// ============================================================================
// Auto-Tag Generation
// ============================================================================

export interface AutoTagSuggestion {
  tagName: string
  category: string
  confidence: number
  reason: string
}

/**
 * Analyzes purchase history to suggest auto-generated tags
 */
export function generateAutoTags(
  purchases: PurchaseWithProduct[]
): AutoTagSuggestion[] {
  const suggestions: AutoTagSuggestion[] = []
  const categoryCount: Record<string, number> = {}
  const productCount: Record<string, number> = {}

  // Count purchases by category and product
  for (const purchase of purchases) {
    const category = purchase.product.category
    const productName = purchase.product.name.toLowerCase()

    categoryCount[category] = (categoryCount[category] || 0) + 1
    productCount[productName] = (productCount[productName] || 0) + 1
  }

  // Generate category-based tags
  for (const [category, count] of Object.entries(categoryCount)) {
    if (count >= 2) {
      const tagInfo = getCategoryTag(category as ProductCategory, count)
      if (tagInfo) {
        suggestions.push(tagInfo)
      }
    }
  }

  // Generate product-specific tags
  for (const [product, count] of Object.entries(productCount)) {
    if (count >= 2) {
      const tagInfo = getProductTag(product, count)
      if (tagInfo) {
        suggestions.push(tagInfo)
      }
    }
  }

  return suggestions.sort((a, b) => b.confidence - a.confidence)
}

function getCategoryTag(
  category: ProductCategory,
  count: number
): AutoTagSuggestion | null {
  const confidence = Math.min(0.95, 0.5 + count * 0.15)

  const categoryTags: Record<ProductCategory, { name: string; category: string }> = {
    SPA: { name: 'Wellness Enthusiast', category: 'PREFERENCE' },
    DINING: { name: 'Foodie', category: 'PREFERENCE' },
    EXPERIENCE: { name: 'Adventure Seeker', category: 'LIFESTYLE' },
    ROOM_UPGRADE: { name: 'Comfort Seeker', category: 'PREFERENCE' },
    LATE_CHECKOUT: { name: 'Late Riser', category: 'BEHAVIOR' },
    EARLY_CHECKIN: { name: 'Early Bird', category: 'BEHAVIOR' },
    TRANSPORTATION: { name: 'Explorer', category: 'LIFESTYLE' },
    AMENITY: { name: 'Luxury Lover', category: 'PREFERENCE' },
    PACKAGE: { name: 'Value Maximizer', category: 'BEHAVIOR' },
    OTHER: { name: '', category: '' },
  }

  const tagInfo = categoryTags[category]
  if (!tagInfo.name) return null

  return {
    tagName: tagInfo.name,
    category: tagInfo.category,
    confidence,
    reason: `Purchased ${count} ${category.toLowerCase()} items`,
  }
}

function getProductTag(product: string, count: number): AutoTagSuggestion | null {
  const confidence = Math.min(0.90, 0.4 + count * 0.2)

  // Product-specific tag mapping
  const productTags: Record<string, { name: string; category: string }> = {
    'steak': { name: 'Meat Lover', category: 'PREFERENCE' },
    'wine': { name: 'Wine Enthusiast', category: 'PREFERENCE' },
    'massage': { name: 'Spa Regular', category: 'BEHAVIOR' },
    'couples': { name: 'Romantic Traveler', category: 'LIFESTYLE' },
    'champagne': { name: 'Celebrator', category: 'LIFESTYLE' },
    'golf': { name: 'Golf Enthusiast', category: 'LIFESTYLE' },
    'fitness': { name: 'Fitness Focused', category: 'LIFESTYLE' },
    'vegan': { name: 'Plant-Based', category: 'PREFERENCE' },
    'vegetarian': { name: 'Vegetarian', category: 'PREFERENCE' },
  }

  for (const [keyword, tagInfo] of Object.entries(productTags)) {
    if (product.includes(keyword)) {
      return {
        tagName: tagInfo.name,
        category: tagInfo.category,
        confidence,
        reason: `Ordered "${product}" ${count} times`,
      }
    }
  }

  return null
}
