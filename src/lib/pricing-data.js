/**
 * Pricing for the online ordering platform.
 *
 * The Pricing page loads the LIVE plans from the platform backend
 * (GET {VITE_SAAS_API_URL}/public/plans, see lib/usePlans.js). They are exactly what the
 * superadmin sets in More > Plan defaults, so a change there shows on this site within seconds.
 *
 * FALLBACK_PLANS below is only used when the backend cannot be reached (or VITE_SAAS_API_URL is
 * not set). It has the same shape as the API answer and the defaults from the platform's code
 * (backend/src/config/plans.js). If the live prices ever differ, the live ones win.
 *
 * RULES (from the company handoff):
 *  - Never show the setup-fee amount and never call it tentative or negotiable.
 *  - Prices are in rupees and GST is extra.
 *  - The per-order fee is shown only as a range (never the slabs).
 */

// The setup fee is stated only in this form, on every page.
export const SETUP_FEE_STATEMENT =
    "A one-time setup fee applies when your shop joins. It is quoted in writing before you commit, billed separately by invoice (not through this website), and is non-refundable.";

// What every plan includes (these do not change by plan).
export const EVERY_PLAN_INCLUDES = [
    "Delivery and pickup, switched on or off by the shop owner",
    "Customer app on website and phone, with an order timeline",
    "Rider Call button for customers",
    "Coupons and tax invoices",
    "Multiple languages",
    { text: "Table booking", foodOnly: true },
];

export const FALLBACK_PLANS = {
    currency: "INR",
    gstPercent: 18,
    freeDays: 30,
    graceDays: 3,
    // minimumRs: the Partner monthly minimum; firstTopupRs: the first order-fee wallet top-up is at least this
    partner: { name: "Partner", feeMinRs: 3, feeMaxRs: 15, minimumRs: 999, firstTopupRs: 1000 },
    growth: { name: "Growth", priceRs: 2999 },
    pro: { name: "Pro", priceRs: 4999 },
    monthDiscounts: { 1: 0, 2: 0, 3: 5, 4: 0, 5: 0, 6: 10 },
    includedBranches: 2,
    branchAddonRs: 1499,
    features: [
        { key: "dineIn", label: "Dine-in ordering with QR tables", plans: ["growth", "pro"] },
        { key: "riderLiveMap", label: "Rider live map for customers", plans: ["growth", "pro"] },
        { key: "soundboxVoice", label: "Soundbox voice (app only)", plans: ["growth", "pro"] },
        { key: "services", label: "Services and inquiries", plans: ["growth", "pro"] },
        { key: "loyalty", label: "Loyalty and rewards", plans: ["growth", "pro"] },
        { key: "autoAccept", label: "Auto-accept orders", plans: ["growth", "pro"] },
        { key: "costsProfit", label: "Costs and profit view", plans: ["growth", "pro"] },
        { key: "bulkOrders", label: "Bulk orders", plans: ["pro"] },
        { key: "fullExports", label: "Full exports (customers, orders, items, reports)", plans: ["pro"] },
        { key: "analytics", label: "Business analytics and PDF reports", plans: ["pro"] },
        { key: "customPush", label: "Custom and daily automatic push", plans: ["pro"] },
        { key: "multiBranch", label: "Multi-branch", plans: ["pro"] },
        { key: "customDomain", label: "Custom domain", plans: ["pro"] },
    ],
    limits: {
        riders: { partner: 2, growth: null, pro: null },
        staff: { partner: 0, growth: 5, pro: null },
    },
    // per shop type (the chips on the Pricing page), the same shape as the live answer
    groups: [
        {
            "id": "quick",
            "label": "Quick commerce",
            "hint": "Fast delivery from a nearby store: daily needs in minutes.",
            "set": "quick",
            "subs": [
                {
                    "id": "general",
                    "label": "General store",
                    "priceKind": "store"
                },
                {
                    "id": "grocery",
                    "label": "Grocery",
                    "priceKind": "grocery"
                },
                {
                    "id": "beauty",
                    "label": "Beauty and personal care",
                    "priceKind": "beauty"
                },
                {
                    "id": "stationery",
                    "label": "Stationery",
                    "priceKind": "stationery"
                },
                {
                    "id": "gifts",
                    "label": "Gifts",
                    "priceKind": "gifts"
                }
            ]
        },
        {
            "id": "restaurant",
            "label": "Food & Restaurants",
            "hint": "Restaurants, cafés, bakeries, sweet shops, cloud kitchens.",
            "set": "restaurant",
            "subs": [
                {
                    "id": "restaurant",
                    "label": "Food & Restaurants",
                    "priceKind": "restaurant"
                }
            ]
        },
        {
            "id": "ecommerce",
            "label": "E-commerce",
            "hint": "An online store with product pages, specifications and returns.",
            "set": "market",
            "subs": [
                {
                    "id": "electronics",
                    "label": "Electronics",
                    "priceKind": "electronics"
                },
                {
                    "id": "home",
                    "label": "Home and kitchen",
                    "priceKind": "home"
                },
                {
                    "id": "fashion",
                    "label": "Fashion",
                    "priceKind": "fashion"
                },
                {
                    "id": "beauty",
                    "label": "Beauty",
                    "priceKind": "beauty"
                },
                {
                    "id": "toys",
                    "label": "Toys and games",
                    "priceKind": "toys"
                },
                {
                    "id": "sports",
                    "label": "Sports",
                    "priceKind": "sports"
                },
                {
                    "id": "gifts",
                    "label": "Gifts",
                    "priceKind": "gifts"
                },
                {
                    "id": "stationery",
                    "label": "Stationery",
                    "priceKind": "stationery"
                }
            ]
        },
        {
            "id": "wholesale",
            "label": "Wholesale",
            "hint": "Selling in bulk to other shops and businesses.",
            "set": "wholesale",
            "subs": [
                {
                    "id": "grocery",
                    "label": "Grocery and FMCG",
                    "priceKind": "wholesale"
                },
                {
                    "id": "fashion",
                    "label": "Garments and footwear",
                    "priceKind": "wholesale"
                },
                {
                    "id": "electronics",
                    "label": "Electronics",
                    "priceKind": "wholesale"
                },
                {
                    "id": "stationery",
                    "label": "Stationery",
                    "priceKind": "wholesale"
                },
                {
                    "id": "home",
                    "label": "Home and kitchen",
                    "priceKind": "wholesale"
                },
                {
                    "id": "general",
                    "label": "Mixed goods",
                    "priceKind": "wholesale"
                }
            ]
        }
    ],
    prices: {
        "restaurant": {
            "growthRs": 2999,
            "proRs": 4999,
            "partner": {
                "feeMinRs": 3,
                "feeMaxRs": 15,
                "minimumRs": 999
            }
        },
        "grocery": {
            "growthRs": 2999,
            "proRs": 4999,
            "partner": {
                "feeMinRs": 3,
                "feeMaxRs": 15,
                "minimumRs": 999
            }
        },
        "store": {
            "growthRs": 2999,
            "proRs": 4999,
            "partner": {
                "feeMinRs": 3,
                "feeMaxRs": 15,
                "minimumRs": 999
            }
        },
        "stationery": {
            "growthRs": 2999,
            "proRs": 4999,
            "partner": {
                "feeMinRs": 3,
                "feeMaxRs": 15,
                "minimumRs": 999
            }
        },
        "toys": {
            "growthRs": 2999,
            "proRs": 4999,
            "partner": {
                "feeMinRs": 3,
                "feeMaxRs": 15,
                "minimumRs": 999
            }
        },
        "home": {
            "growthRs": 2999,
            "proRs": 4999,
            "partner": {
                "feeMinRs": 3,
                "feeMaxRs": 15,
                "minimumRs": 999
            }
        },
        "fashion": {
            "growthRs": 2999,
            "proRs": 4999,
            "partner": {
                "feeMinRs": 3,
                "feeMaxRs": 15,
                "minimumRs": 999
            }
        },
        "electronics": {
            "growthRs": 2999,
            "proRs": 4999,
            "partner": {
                "feeMinRs": 3,
                "feeMaxRs": 15,
                "minimumRs": 999
            }
        },
        "beauty": {
            "growthRs": 2999,
            "proRs": 4999,
            "partner": {
                "feeMinRs": 3,
                "feeMaxRs": 15,
                "minimumRs": 999
            }
        },
        "sports": {
            "growthRs": 2999,
            "proRs": 4999,
            "partner": {
                "feeMinRs": 3,
                "feeMaxRs": 15,
                "minimumRs": 999
            }
        },
        "gifts": {
            "growthRs": 2999,
            "proRs": 4999,
            "partner": {
                "feeMinRs": 3,
                "feeMaxRs": 15,
                "minimumRs": 999
            }
        },
        "wholesale": {
            "growthRs": 2999,
            "proRs": 4999,
            "partner": {
                "feeMinRs": 3,
                "feeMaxRs": 15,
                "minimumRs": 999
            }
        }
    },
    sets: {
        "restaurant": {
            "name": "Food & Restaurants",
            "features": [
                {
                    "key": "dineIn",
                    "label": "Dine-in ordering with QR tables",
                    "plans": [
                        "growth",
                        "pro"
                    ]
                },
                {
                    "key": "riderLiveMap",
                    "label": "Rider live map for customers",
                    "plans": [
                        "growth",
                        "pro"
                    ]
                },
                {
                    "key": "soundboxVoice",
                    "label": "Soundbox voice (app only)",
                    "plans": [
                        "growth",
                        "pro"
                    ]
                },
                {
                    "key": "services",
                    "label": "Services and inquiries",
                    "plans": [
                        "growth",
                        "pro"
                    ]
                },
                {
                    "key": "loyalty",
                    "label": "Loyalty and rewards",
                    "plans": [
                        "growth",
                        "pro"
                    ]
                },
                {
                    "key": "autoAccept",
                    "label": "Auto-accept orders",
                    "plans": [
                        "growth",
                        "pro"
                    ]
                },
                {
                    "key": "costsProfit",
                    "label": "Costs and profit view",
                    "plans": [
                        "growth",
                        "pro"
                    ]
                },
                {
                    "key": "staffLogins",
                    "label": "Kitchen and waiter logins",
                    "plans": [
                        "growth",
                        "pro"
                    ]
                },
                {
                    "key": "bulkOrders",
                    "label": "Bulk orders",
                    "plans": [
                        "pro"
                    ]
                },
                {
                    "key": "fullExports",
                    "label": "Full exports (customers, orders, items, reports)",
                    "plans": [
                        "pro"
                    ]
                },
                {
                    "key": "analytics",
                    "label": "Business analytics and PDF reports",
                    "plans": [
                        "pro"
                    ]
                },
                {
                    "key": "customPush",
                    "label": "Custom and daily automatic push",
                    "plans": [
                        "pro"
                    ]
                },
                {
                    "key": "multiBranch",
                    "label": "Multi-branch",
                    "plans": [
                        "pro"
                    ]
                },
                {
                    "key": "customDomain",
                    "label": "Custom domain",
                    "plans": [
                        "pro"
                    ]
                }
            ],
            "limits": [
                "riders",
                "staff"
            ]
        },
        "quick": {
            "name": "Quick commerce",
            "features": [
                {
                    "key": "riderLiveMap",
                    "label": "Rider live map for customers",
                    "plans": [
                        "growth",
                        "pro"
                    ]
                },
                {
                    "key": "soundboxVoice",
                    "label": "Soundbox voice (app only)",
                    "plans": [
                        "growth",
                        "pro"
                    ]
                },
                {
                    "key": "loyalty",
                    "label": "Loyalty and rewards",
                    "plans": [
                        "growth",
                        "pro"
                    ]
                },
                {
                    "key": "autoAccept",
                    "label": "Auto-accept orders",
                    "plans": [
                        "growth",
                        "pro"
                    ]
                },
                {
                    "key": "costsProfit",
                    "label": "Costs and profit view",
                    "plans": [
                        "growth",
                        "pro"
                    ]
                },
                {
                    "key": "itemSheet",
                    "label": "Add many items from a sheet",
                    "plans": [
                        "growth",
                        "pro"
                    ]
                },
                {
                    "key": "makeOffer",
                    "label": "Make an offer (customers bargain)",
                    "plans": [
                        "growth",
                        "pro"
                    ]
                },
                {
                    "key": "exchanges",
                    "label": "Exchanges (a new size or colour instead of a refund)",
                    "plans": [
                        "growth",
                        "pro"
                    ]
                },
                {
                    "key": "fullExports",
                    "label": "Full exports (customers, orders, items, reports)",
                    "plans": [
                        "pro"
                    ]
                },
                {
                    "key": "analytics",
                    "label": "Business analytics and PDF reports",
                    "plans": [
                        "pro"
                    ]
                },
                {
                    "key": "customPush",
                    "label": "Custom and daily automatic push",
                    "plans": [
                        "pro"
                    ]
                },
                {
                    "key": "multiBranch",
                    "label": "Multi-branch",
                    "plans": [
                        "pro"
                    ]
                },
                {
                    "key": "customDomain",
                    "label": "Custom domain",
                    "plans": [
                        "pro"
                    ]
                }
            ],
            "limits": [
                "riders"
            ]
        },
        "market": {
            "name": "E-commerce",
            "features": [
                {
                    "key": "riderLiveMap",
                    "label": "Rider live map for customers",
                    "plans": [
                        "growth",
                        "pro"
                    ]
                },
                {
                    "key": "soundboxVoice",
                    "label": "Soundbox voice (app only)",
                    "plans": [
                        "growth",
                        "pro"
                    ]
                },
                {
                    "key": "loyalty",
                    "label": "Loyalty and rewards",
                    "plans": [
                        "growth",
                        "pro"
                    ]
                },
                {
                    "key": "autoAccept",
                    "label": "Auto-accept orders",
                    "plans": [
                        "growth",
                        "pro"
                    ]
                },
                {
                    "key": "costsProfit",
                    "label": "Costs and profit view",
                    "plans": [
                        "growth",
                        "pro"
                    ]
                },
                {
                    "key": "itemSheet",
                    "label": "Add many items from a sheet",
                    "plans": [
                        "growth",
                        "pro"
                    ]
                },
                {
                    "key": "makeOffer",
                    "label": "Make an offer (customers bargain)",
                    "plans": [
                        "growth",
                        "pro"
                    ]
                },
                {
                    "key": "exchanges",
                    "label": "Exchanges (a new size or colour instead of a refund)",
                    "plans": [
                        "growth",
                        "pro"
                    ]
                },
                {
                    "key": "priceWatch",
                    "label": "Price-drop alerts for customers",
                    "plans": [
                        "growth",
                        "pro"
                    ]
                },
                {
                    "key": "tradeBuyers",
                    "label": "Trade buyers (wholesale with GST)",
                    "plans": [
                        "pro"
                    ]
                },
                {
                    "key": "fullExports",
                    "label": "Full exports (customers, orders, items, reports)",
                    "plans": [
                        "pro"
                    ]
                },
                {
                    "key": "analytics",
                    "label": "Business analytics and PDF reports",
                    "plans": [
                        "pro"
                    ]
                },
                {
                    "key": "customPush",
                    "label": "Custom and daily automatic push",
                    "plans": [
                        "pro"
                    ]
                },
                {
                    "key": "multiBranch",
                    "label": "Multi-branch",
                    "plans": [
                        "pro"
                    ]
                },
                {
                    "key": "customDomain",
                    "label": "Custom domain",
                    "plans": [
                        "pro"
                    ]
                }
            ],
            "limits": [
                "riders"
            ]
        },
        "wholesale": {
            "name": "E-commerce",
            "features": [
                {
                    "key": "riderLiveMap",
                    "label": "Rider live map for customers",
                    "plans": [
                        "growth",
                        "pro"
                    ]
                },
                {
                    "key": "soundboxVoice",
                    "label": "Soundbox voice (app only)",
                    "plans": [
                        "growth",
                        "pro"
                    ]
                },
                {
                    "key": "loyalty",
                    "label": "Loyalty and rewards",
                    "plans": [
                        "growth",
                        "pro"
                    ]
                },
                {
                    "key": "autoAccept",
                    "label": "Auto-accept orders",
                    "plans": [
                        "growth",
                        "pro"
                    ]
                },
                {
                    "key": "costsProfit",
                    "label": "Costs and profit view",
                    "plans": [
                        "growth",
                        "pro"
                    ]
                },
                {
                    "key": "itemSheet",
                    "label": "Add many items from a sheet",
                    "plans": [
                        "growth",
                        "pro"
                    ]
                },
                {
                    "key": "makeOffer",
                    "label": "Make an offer (customers bargain)",
                    "plans": [
                        "growth",
                        "pro"
                    ]
                },
                {
                    "key": "exchanges",
                    "label": "Exchanges (a new size or colour instead of a refund)",
                    "plans": [
                        "growth",
                        "pro"
                    ]
                },
                {
                    "key": "priceWatch",
                    "label": "Price-drop alerts for customers",
                    "plans": [
                        "growth",
                        "pro"
                    ]
                },
                {
                    "key": "tradeBuyers",
                    "label": "Trade buyers (wholesale with GST)",
                    "plans": [
                        "partner",
                        "growth",
                        "pro"
                    ]
                },
                {
                    "key": "fullExports",
                    "label": "Full exports (customers, orders, items, reports)",
                    "plans": [
                        "pro"
                    ]
                },
                {
                    "key": "analytics",
                    "label": "Business analytics and PDF reports",
                    "plans": [
                        "pro"
                    ]
                },
                {
                    "key": "customPush",
                    "label": "Custom and daily automatic push",
                    "plans": [
                        "pro"
                    ]
                },
                {
                    "key": "multiBranch",
                    "label": "Multi-branch",
                    "plans": [
                        "pro"
                    ]
                },
                {
                    "key": "customDomain",
                    "label": "Custom domain",
                    "plans": [
                        "pro"
                    ]
                }
            ],
            "limits": [
                "riders"
            ]
        }
    },
};

// What the Pricing page shows for one chip: the prices of its price list and the features of its plan set.
// An old answer without groups (before the platform sends them) falls back to the general prices and every feature.
export function viewFor(plans, groupId, subId) {
    const groups = Array.isArray(plans.groups) && plans.groups.length ? plans.groups : FALLBACK_PLANS.groups;
    const group = groups.find((g) => g.id === groupId) || groups[0];
    const sub = group.subs.find((x) => x.id === subId) || group.subs[0];
    const price = (plans.prices && sub && plans.prices[sub.priceKind]) || null;
    const set = (plans.sets || FALLBACK_PLANS.sets)[group.set];
    return {
        group, sub,
        growthRs: price ? price.growthRs : plans.growth.priceRs,
        proRs: price ? price.proRs : plans.pro.priceRs,
        partner: price ? { ...plans.partner, ...price.partner } : plans.partner,
        features: set ? set.features : plans.features,
        showStaff: set ? set.limits.includes("staff") : true,
        food: group.id === "restaurant",
    };
}
