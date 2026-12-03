module.exports = [
"[project]/app/layout.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>RootLayout,
    "generateMetadata",
    ()=>generateMetadata
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$business$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/business.ts [app-rsc] (ecmascript)");
;
;
;
;
;
;
;
;
function generateMetadata() {
    return {
        metadataBase: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$business$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["business"].siteUrl ? new URL(__TURBOPACK__imported__module__$5b$project$5d2f$content$2f$business$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["business"].siteUrl) : undefined,
        title: {
            default: "VIALCAMPO 44 | Servicio Oficial VIGIA",
            template: "%s | VIALCAMPO 44"
        },
        description: "Mecánica, soluciones VIGIA y repuestos para camiones, maquinaria y vehículos de trabajo.",
        robots: {
            index: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$business$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isPublicationReady"],
            follow: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$business$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isPublicationReady"]
        },
        openGraph: {
            title: "VIALCAMPO 44 | Servicio Oficial VIGIA",
            description: "Mecánica, soluciones VIGIA y repuestos para vehículos de trabajo.",
            type: "website",
            url: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$business$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["business"].siteUrl ?? undefined,
            images: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$business$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["business"].siteUrl ? [
                {
                    url: "/assets/site/hero/hero-taller-desktop.webp",
                    alt: "VIALCAMPO 44"
                }
            ] : undefined
        }
    };
}
function RootLayout({ children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("html", {
        lang: "es",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("body", {
            children: children
        }, void 0, false, {
            fileName: "[project]/app/layout.tsx",
            lineNumber: 39,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/app/layout.tsx",
        lineNumber: 38,
        columnNumber: 5
    }, this);
}
}),
"[project]/app/layout.tsx [app-rsc] (ecmascript, Next.js Server Component)", (function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/app/layout.tsx [app-rsc] (ecmascript)"));
}),
"[project]/content/business.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "business",
    ()=>business,
    "hasVerifiedContact",
    ()=>hasVerifiedContact,
    "hasVerifiedLocation",
    ()=>hasVerifiedLocation,
    "isPublicationReady",
    ()=>isPublicationReady,
    "whatsappHref",
    ()=>whatsappHref
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$verified$2d$business$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/content/verified-business.json.[json].cjs [app-rsc] (ecmascript)");
;
function readValue(name) {
    const value = process.env[name]?.trim();
    return value || null;
}
function normalizeWhatsapp(value) {
    if (!value) return null;
    const digits = value.replace(/\D/g, "");
    return digits.length >= 8 ? digits : null;
}
function safeExternalUrl(value, allowedHosts) {
    if (!value) return null;
    try {
        const url = new URL(value);
        if (url.protocol !== "https:") return null;
        if (allowedHosts && !allowedHosts.some((host)=>url.hostname === host || url.hostname.endsWith(`.${host}`))) {
            return null;
        }
        return url.toString();
    } catch  {
        return null;
    }
}
const whatsappDigits = normalizeWhatsapp(readValue("VIALCAMPO_WHATSAPP_E164"));
const business = {
    displayName: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$verified$2d$business$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].displayName,
    whatsappE164: whatsappDigits,
    phoneDisplay: readValue("VIALCAMPO_PHONE_DISPLAY"),
    email: readValue("VIALCAMPO_EMAIL") ?? __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$verified$2d$business$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].email,
    addressDisplay: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$verified$2d$business$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].addressDisplay,
    address: readValue("VIALCAMPO_ADDRESS") ?? __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$verified$2d$business$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].address,
    locality: readValue("VIALCAMPO_LOCALITY") ?? __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$verified$2d$business$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].locality,
    province: __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$verified$2d$business$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].province,
    openingHours: readValue("VIALCAMPO_OPENING_HOURS"),
    mapsUrl: safeExternalUrl(readValue("VIALCAMPO_MAPS_URL") ?? __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$verified$2d$business$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].mapsUrl, [
        "google.com",
        "goo.gl"
    ]),
    mapsEmbedUrl: safeExternalUrl(readValue("VIALCAMPO_MAPS_EMBED_URL") ?? __TURBOPACK__imported__module__$5b$project$5d2f$content$2f$verified$2d$business$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].mapsEmbedUrl, [
        "google.com"
    ]),
    siteUrl: safeExternalUrl(readValue("VIALCAMPO_SITE_URL"))
};
const hasVerifiedContact = Boolean(business.whatsappE164 && business.address && business.locality && business.openingHours);
const hasVerifiedLocation = Boolean(business.address && business.locality && business.mapsUrl && business.mapsEmbedUrl);
const isPublicationReady = Boolean(hasVerifiedContact && business.phoneDisplay && business.email && business.mapsUrl && business.mapsEmbedUrl && business.siteUrl);
function whatsappHref(source, detail) {
    if (!business.whatsappE164) return null;
    const message = [
        "Hola, quiero hacer una consulta a VIALCAMPO 44.",
        detail ? `Referencia: ${detail}.` : null,
        `Origen: ${source}.`
    ].filter(Boolean).join(" ");
    return `https://wa.me/${business.whatsappE164}?text=${encodeURIComponent(message)}`;
}
}),
"[project]/content/verified-business.json.[json].cjs [app-rsc] (ecmascript)", ((__turbopack_context__, module, exports) => {

module.exports = {
    "displayName": "VIALCAMPO 44",
    "email": "Vialcampo44@gmail.com",
    "addressDisplay": "Av. 44 3017, La Plata",
    "address": "Av. 44 3017, B1901GPA",
    "locality": "Lisandro Olmos",
    "province": "Buenos Aires",
    "mapsUrl": "https://maps.app.goo.gl/7UE9Nbu5hMh69ETz8",
    "mapsEmbedUrl": "https://www.google.com/maps?q=-34.9562414,-58.0057273&z=18&output=embed"
};
}),
"[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

module.exports = __turbopack_context__.r("[project]/node_modules/next/dist/server/route-modules/app-page/module.compiled.js [app-rsc] (ecmascript)").vendored['react-rsc'].ReactJsxDevRuntime;
}),
];

//# sourceMappingURL=_0jsdspc._.js.map