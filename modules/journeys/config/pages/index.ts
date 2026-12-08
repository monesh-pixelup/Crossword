import type { JourneyPage } from "../../lib/types";
import { apparelAdMatchedLandingPage } from "./apparel-ad-matched-landing-page";
import { apparelAuthenticityProof } from "./apparel-authenticity-proof";
import { apparelCareTipsAndDrops } from "./apparel-care-tips-and-drops";
import { apparelCartReminderText } from "./apparel-cart-reminder-text";
import { apparelCompareTwoSneakers } from "./apparel-compare-two-sneakers";
import { apparelCompleteTheLook } from "./apparel-complete-the-look";
import { apparelDeliveryDateByZipCode } from "./apparel-delivery-date-by-zip-code";
import { apparelDropDayQueue } from "./apparel-drop-day-queue";
import { apparelFailedPaymentRecovery } from "./apparel-failed-payment-recovery";
import { apparelFinalSaleExplained } from "./apparel-final-sale-explained";
import { apparelFirstVisitTasteFinder } from "./apparel-first-visit-taste-finder";
import { apparelFourHourStoreHold } from "./apparel-four-hour-store-hold";
import { apparelNarrowTheCollection } from "./apparel-narrow-the-collection";
import { apparelOrderTracking } from "./apparel-order-tracking";
import { apparelPayAtPickup } from "./apparel-pay-at-pickup";
import { apparelReserveInStore } from "./apparel-reserve-in-store";
import { apparelShopByAesthetic } from "./apparel-shop-by-aesthetic";
import { apparelShopTheStory } from "./apparel-shop-the-story";
import { apparelSizeExchange } from "./apparel-size-exchange";
import { apparelSizeFitAdvisor } from "./apparel-size-fit-advisor";
import { apparelSneakerCareAddOn } from "./apparel-sneaker-care-add-on";
import { apparelSoldOutSizeWaitlist } from "./apparel-sold-out-size-waitlist";
import { apparelSplitPayments } from "./apparel-split-payments";
import { apparelStoreEventsAndCafe } from "./apparel-store-events-and-cafe";
import { apparelVideoReviewToProduct } from "./apparel-video-review-to-product";
import { pageSlugs } from "./slugs";
import { wellnessAdMatchedLandingPage } from "./wellness-ad-matched-landing-page";
import { wellnessCoffeeAlternative } from "./wellness-coffee-alternative";
import { wellnessGoalFinder } from "./wellness-goal-finder";
import { wellnessIngredientProof } from "./wellness-ingredient-proof";
import { wellnessMorningAndEveningStack } from "./wellness-morning-and-evening-stack";
import { wellnessSubscribeWithoutTheTrap } from "./wellness-subscribe-without-the-trap";
import { wellnessHeatSafeShipping } from "./wellness-heat-safe-shipping";
import { wellnessGameForADiscount } from "./wellness-game-for-a-discount";
import { wellnessSplitTheCost } from "./wellness-split-the-cost";
import { wellnessEveningRoutineAddOn } from "./wellness-evening-routine-add-on";
import { wellnessCartReminderWhatsapp } from "./wellness-cart-reminder-whatsapp";
import { wellnessOrderTracking } from "./wellness-order-tracking";
import { wellnessRefillReminder } from "./wellness-refill-reminder";
import { wellnessDay7And28CheckIns } from "./wellness-day-7-and-28-check-ins";
import { beautyGoalFinder } from "./beauty-goal-finder";
import { beautyShadeMatchedLandingPage } from "./beauty-shade-matched-landing-page";
import { beautyIngredientSearch } from "./beauty-ingredient-search";
import { beautyShopTheRoutineInTheArticle } from "./beauty-shop-the-routine-in-the-article";
import { beautyCreatorLookMatcher } from "./beauty-creator-look-matcher";
import { beautyLimitedShadeLaunch } from "./beauty-limited-shade-launch";
import { beautyFindMyMatchQuiz } from "./beauty-find-my-match-quiz";
import { beautyShadeAndUndertoneMatch } from "./beauty-shade-and-undertone-match";
import { beautyIngredientListDecoder } from "./beauty-ingredient-list-decoder";
import { beautyLayeringActivesSafely } from "./beauty-layering-actives-safely";
import { beautyBrushBuildAndSize } from "./beauty-brush-build-and-size";
import { beautyMorningAndNightRoutine } from "./beauty-morning-and-night-routine";
import { beautySustainabilityProof } from "./beauty-sustainability-proof";
import { beautySoldOutShade } from "./beauty-sold-out-shade";
import { beautyTalkToAnArtist } from "./beauty-talk-to-an-artist";
import { beautyFreeShippingAndRewards } from "./beauty-free-shipping-and-rewards";
import { beautyRefillTiming } from "./beauty-refill-timing";
import { beautyShadeGuarantee } from "./beauty-shade-guarantee";
import { beautyShippingAndProtection } from "./beauty-shipping-and-protection";
import { beautyMinisAndSplitPay } from "./beauty-minis-and-split-pay";
import { beautyCartReminderWithShade } from "./beauty-cart-reminder-with-shade";
import { beautyOrderHelp } from "./beauty-order-help";
import { beautyReturnsAndDamage } from "./beauty-returns-and-damage";
import { beautyHowToApply } from "./beauty-how-to-apply";
import { beautyRefillBeforeItTurns } from "./beauty-refill-before-it-turns";
import { beautyPhotoReviewsAndReferrals } from "./beauty-photo-reviews-and-referrals";
import { beautyRecycleTheEmpties } from "./beauty-recycle-the-empties";
import { jewelryGiftOrSelfFinder } from "./jewelry-gift-or-self-finder";
import { jewelryAdMatchedLandingPage } from "./jewelry-ad-matched-landing-page";
import { jewelryGiftByMeaning } from "./jewelry-gift-by-meaning";
import { jewelryShopTheMakersStory } from "./jewelry-shop-the-makers-story";
import { jewelryStylingVideoToStack } from "./jewelry-styling-video-to-stack";
import { jewelryLimitedAndCharityDrops } from "./jewelry-limited-and-charity-drops";
import { jewelryGiftFinderQuiz } from "./jewelry-gift-finder-quiz";
import { jewelryRingAndBraceletSizing } from "./jewelry-ring-and-bracelet-sizing";
import { jewelryMetalsAndStonesExplained } from "./jewelry-metals-and-stones-explained";
import { jewelryCharmAndEngravingBuilder } from "./jewelry-charm-and-engraving-builder";
import { jewelryStacksAndBridalSets } from "./jewelry-stacks-and-bridal-sets";
import { jewelryEthicalMakingProof } from "./jewelry-ethical-making-proof";
import { jewelryTrustForABigPurchase } from "./jewelry-trust-for-a-big-purchase";
import { jewelrySoldOutClosestMatch } from "./jewelry-sold-out-closest-match";
import { jewelryTalkToAJeweler } from "./jewelry-talk-to-a-jeweler";
import { jewelryFreeShippingAndGiftWrap } from "./jewelry-free-shipping-and-gift-wrap";
import { jewelryFinalSaleRules } from "./jewelry-final-sale-rules";
import { jewelryInternationalDeliveryAndDuties } from "./jewelry-international-delivery-and-duties";
import { jewelryPayInInstallments } from "./jewelry-pay-in-installments";
import { jewelryCareKitAndGiftReadyAddOn } from "./jewelry-care-kit-and-gift-ready-add-on";
import { jewelryCartReminderWhatsapp } from "./jewelry-cart-reminder-whatsapp";
import { jewelryTrackingCustomsAndAddressFixes } from "./jewelry-tracking-customs-and-address-fixes";
import { jewelryWarrantyOrNormalWear } from "./jewelry-warranty-or-normal-wear";
import { jewelryCareAndStorage } from "./jewelry-care-and-storage";
import { jewelryNextCharmForTheNextMilestone } from "./jewelry-next-charm-for-the-next-milestone";
import { jewelryRingFitAndGiftCheckIn } from "./jewelry-ring-fit-and-gift-check-in";
import { jewelryRepairAndReplating } from "./jewelry-repair-and-replating";
import { wellnessRoutineBuilder } from "./wellness-routine-builder";
import { wellnessSafetyQuestions } from "./wellness-safety-questions";
import { wellnessSprayOrGummies } from "./wellness-spray-or-gummies";
import { wellnessSymptomSearch } from "./wellness-symptom-search";

// Each page is written and checked on its own, then added here and to slugs.ts.
const written: JourneyPage[] = [
  apparelSizeFitAdvisor,
  apparelCompareTwoSneakers,
  apparelAuthenticityProof,
  apparelFinalSaleExplained,
  apparelSoldOutSizeWaitlist,
  apparelReserveInStore,
  apparelFourHourStoreHold,
  apparelCompleteTheLook,
  apparelSneakerCareAddOn,
  apparelDeliveryDateByZipCode,
  apparelCartReminderText,
  apparelOrderTracking,
  apparelSizeExchange,
  apparelCareTipsAndDrops,
  apparelPayAtPickup,
  apparelSplitPayments,
  apparelFailedPaymentRecovery,
  apparelStoreEventsAndCafe,
  apparelNarrowTheCollection,
  apparelShopByAesthetic,
  apparelVideoReviewToProduct,
  apparelDropDayQueue,
  apparelFirstVisitTasteFinder,
  apparelAdMatchedLandingPage,
  apparelShopTheStory,
  wellnessGoalFinder,
  wellnessAdMatchedLandingPage,
  wellnessSymptomSearch,
  wellnessCoffeeAlternative,
  wellnessRoutineBuilder,
  wellnessIngredientProof,
  wellnessSafetyQuestions,
  wellnessSprayOrGummies,
  wellnessMorningAndEveningStack,
  wellnessSubscribeWithoutTheTrap,
  wellnessHeatSafeShipping,
  wellnessGameForADiscount,
  wellnessSplitTheCost,
  wellnessEveningRoutineAddOn,
  wellnessCartReminderWhatsapp,
  wellnessOrderTracking,
  wellnessRefillReminder,
  wellnessDay7And28CheckIns,
  beautyGoalFinder,
  beautyShadeMatchedLandingPage,
  beautyIngredientSearch,
  beautyShopTheRoutineInTheArticle,
  beautyCreatorLookMatcher,
  beautyLimitedShadeLaunch,
  beautyFindMyMatchQuiz,
  beautyShadeAndUndertoneMatch,
  beautyIngredientListDecoder,
  beautyLayeringActivesSafely,
  beautyBrushBuildAndSize,
  beautyMorningAndNightRoutine,
  beautySustainabilityProof,
  beautySoldOutShade,
  beautyTalkToAnArtist,
  beautyFreeShippingAndRewards,
  beautyRefillTiming,
  beautyShadeGuarantee,
  beautyShippingAndProtection,
  beautyMinisAndSplitPay,
  beautyCartReminderWithShade,
  beautyOrderHelp,
  beautyReturnsAndDamage,
  beautyHowToApply,
  beautyRefillBeforeItTurns,
  beautyPhotoReviewsAndReferrals,
  beautyRecycleTheEmpties,
  jewelryGiftOrSelfFinder,
  jewelryAdMatchedLandingPage,
  jewelryGiftByMeaning,
  jewelryShopTheMakersStory,
  jewelryStylingVideoToStack,
  jewelryLimitedAndCharityDrops,
  jewelryGiftFinderQuiz,
  jewelryRingAndBraceletSizing,
  jewelryMetalsAndStonesExplained,
  jewelryCharmAndEngravingBuilder,
  jewelryStacksAndBridalSets,
  jewelryEthicalMakingProof,
  jewelryTrustForABigPurchase,
  jewelrySoldOutClosestMatch,
  jewelryTalkToAJeweler,
  jewelryFreeShippingAndGiftWrap,
  jewelryFinalSaleRules,
  jewelryInternationalDeliveryAndDuties,
  jewelryPayInInstallments,
  jewelryCareKitAndGiftReadyAddOn,
  jewelryCartReminderWhatsapp,
  jewelryTrackingCustomsAndAddressFixes,
  jewelryWarrantyOrNormalWear,
  jewelryCareAndStorage,
  jewelryNextCharmForTheNextMilestone,
  jewelryRingFitAndGiftCheckIn,
  jewelryRepairAndReplating,
];

/** The journeys that have a page of their own, by slug. A journey without one is listed on /journeys but not linked. */
export const pages = new Map<string, JourneyPage>(written.map((p) => [p.slug, p]));

// The proxy 404s any journey address slugs.ts doesn't name, so a page missing from it would never be seen.
if (pageSlugs.length !== pages.size || pageSlugs.some((slug) => !pages.has(slug))) {
  throw new Error("modules/journeys/config/pages/slugs.ts must name exactly the pages registered in pages/index.ts");
}
