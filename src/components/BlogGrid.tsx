"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import '@/utils/articleLayout.css';
import AiLabel, { aiLabelId } from '@/components/AiLabel';

interface Author {
    name: string;
    image: string;
}

interface PostWithAuthor {
    slug: string;
    title: string;
    excerpt: string;
    date: string;
    image: string;
    aiImage: boolean;
    tags: string[];
    cluster: string;
    author: Author | null;
}

interface ClusterInfo {
    id: string;
    label: string;
    count: number;
}

interface BlogGridProps {
    posts: PostWithAuthor[];
    clusters: ClusterInfo[];
}

const cardHovers: Record<string, string> = {
    "/images/blog/acne-behandeling-microneedling-peeling-light-therapy-salon-specialisme.jpg": "/images/blog/acne-behandeling-microneedling-peeling-light-therapy-salon-specialisme-2.jpg",
    "/images/blog/ai-chatbot-trainen-salon-data-4-manieren.jpg": "/images/blog/ai-chatbot-trainen-salon-data-4-manieren-2.jpg",
    "/images/blog/ai-telefonist-trainen-behandelnamen-verstaan.jpg": "/images/blog/ai-telefonist-trainen-behandelnamen-verstaan-2.jpg",
    "/images/blog/ai-telefoniste-voor-salons.jpg": "/images/blog/ai-telefoniste-voor-salons-2.jpg",
    "/images/blog/ai-telefoniste-voor-salons.png": "/images/blog/ai-telefoniste-voor-salons-2.jpg",
    "/images/blog/automatische-herinneringen-salon.jpg": "/images/blog/automatische-herinneringen-salon-2.jpg",
    "/images/blog/avg-toestemmingsformulier-salon-klantdossier.jpg": "/images/blog/avg-toestemmingsformulier-salon-klantdossier-2.jpg",
    "/images/blog/beauty-salon-instagram-content-post-formats-boekingen.jpg": "/images/blog/beauty-salon-instagram-content-post-formats-boekingen-2.jpg",
    "/images/blog/beautysalon-google-maps-fotos-posts-opvallen.jpg": "/images/blog/beautysalon-google-maps-fotos-posts-opvallen-2.jpg",
    "/images/blog/behandelpagina-of-prijslijst-salonwebsite.jpg": "/images/blog/behandelpagina-of-prijslijst-salonwebsite-2.jpg",
    "/images/blog/boekhouding-automatiseren-salon-factuur-tot-payout.jpg": "/images/blog/boekhouding-automatiseren-salon-factuur-tot-payout-2.jpg",
    "/images/blog/branding-salon-visuele-consistentie-klanten.jpg": "/images/blog/branding-salon-visuele-consistentie-klanten-2.jpg",
    "/images/blog/bruidsmake-up-beautysalon-pakket-strategie.jpg": "/images/blog/bruidsmake-up-beautysalon-pakket-strategie-2.jpg",
    "/images/blog/buurtwerk-activeren-als-salon-3-boekingen-per-klant.jpg": "/images/blog/buurtwerk-activeren-als-salon-3-boekingen-per-klant-2.jpg",
    "/images/blog/chatbot-behandelprijzen-salon-tonen.jpg": "/images/blog/chatbot-behandelprijzen-salon-tonen-2.jpg",
    "/images/blog/chatbot-of-faq-pagina-beauty-salon.jpg": "/images/blog/chatbot-of-faq-pagina-beauty-salon-2.jpg",
    "/images/blog/concurrentieanalyse-beautysalon-onderscheiden.jpg": "/images/blog/concurrentieanalyse-beautysalon-onderscheiden-2.jpg",
    "/images/blog/cookies-tracking-salonwebsite.jpg": "/images/blog/cookies-tracking-salonwebsite-2.jpg",
    "/images/blog/crm-implementatie-salon-5-dagen.jpg": "/images/blog/crm-implementatie-salon-5-dagen-2.jpg",
    "/images/blog/digitale-telefonist-naast-receptie-salon-grens.jpg": "/images/blog/digitale-telefonist-naast-receptie-salon-grens-2.jpg",
    "/images/blog/dubbele-boekingen-voorkomen-salon-agenda.jpg": "/images/blog/dubbele-boekingen-voorkomen-salon-agenda-2.jpg",
    "/images/blog/facebook-lokaal-salon-2026-zinvol.jpg": "/images/blog/facebook-lokaal-salon-2026-zinvol-2.jpg",
    "/images/blog/fresha-alternatief-salon.jpg": "/images/blog/fresha-alternatief-salon-2.jpg",
    "/images/blog/google-maps-reviews-salon-sterren-niet-genoeg.jpg": "/images/blog/google-maps-reviews-salon-sterren-niet-genoeg-2.jpg",
    "/images/blog/google-qa-sectie-salon-vragen-antwoorden.jpg": "/images/blog/google-qa-sectie-salon-vragen-antwoorden-2.jpg",
    "/images/blog/hashtag-strategie-salon-lokale-klanten-instagram.jpg": "/images/blog/hashtag-strategie-salon-lokale-klanten-instagram-2.jpg",
    "/images/blog/heractivatie-mailflow-salon-inactieve-klanten.jpg": "/images/blog/heractivatie-mailflow-salon-inactieve-klanten-2.jpg",
    "/images/blog/hoe-ai-salons-helpt.jpg": "/images/blog/hoe-ai-salons-helpt-2.jpg",
    "/images/blog/hoe-ai-salons-helpt.png": "/images/blog/hoe-ai-salons-helpt-2.jpg",
    "/images/blog/hoe-klanten-beautysalon-vinden-2026.jpg": "/images/blog/hoe-klanten-beautysalon-vinden-2026-2.jpg",
    "/images/blog/hydrafacial-behandeling-premium-specialisme-salon.jpg": "/images/blog/hydrafacial-behandeling-premium-specialisme-salon-2.jpg",
    "/images/blog/instagram-beauty-salon-meer-klanten.jpg": "/images/blog/instagram-beauty-salon-meer-klanten-2.jpg",
    "/images/blog/instagram-contentkalender-salon-30-dagen.jpg": "/images/blog/instagram-contentkalender-salon-30-dagen-2.jpg",
    "/images/blog/instagram-reels-beauty-salon-formats.jpg": "/images/blog/instagram-reels-beauty-salon-formats-2.jpg",
    "/images/blog/klantenbestand-overzetten-nieuw-salonsysteem.jpg": "/images/blog/klantenbestand-overzetten-nieuw-salonsysteem-2.jpg",
    "/images/blog/klantsegmentatie-salon-vip-klanten.jpg": "/images/blog/klantsegmentatie-salon-vip-klanten-2.jpg",
    "/images/blog/leads-opvolgen-beautysalon-boekingen.jpg": "/images/blog/leads-opvolgen-beautysalon-boekingen-2.jpg",
    "/images/blog/leads-opvolgen-salon-meer-boekingen.jpg": "/images/blog/leads-opvolgen-salon-meer-boekingen-2.jpg",
    "/images/blog/live-chat-of-ai-chatbot-beauty-salon.jpg": "/images/blog/live-chat-of-ai-chatbot-beauty-salon-2.jpg",
    "/images/blog/lokale-seo-beautysalon-meer-klanten.jpg": "/images/blog/lokale-seo-beautysalon-meer-klanten-2.jpg",
    "/images/blog/massage-sportmassage-aanbieden-beauty-salon.jpg": "/images/blog/massage-sportmassage-aanbieden-beauty-salon-2.jpg",
    "/images/blog/meertalige-ai-telefonist-salon-engels-pools.jpg": "/images/blog/meertalige-ai-telefonist-salon-engels-pools-2.jpg",
    "/images/blog/microneedling-beauty-specialisme-setup-pricing.jpg": "/images/blog/microneedling-beauty-specialisme-setup-pricing-2.jpg",
    "/images/blog/mobiele-salon-website-conversie-verbeteringen.jpg": "/images/blog/mobiele-salon-website-conversie-verbeteringen-2.jpg",
    "/images/blog/nagelstudio-aan-huis-starten-eerste-20-klanten.jpg": "/images/blog/nagelstudio-aan-huis-starten-eerste-20-klanten-2.jpg",
    "/images/blog/nagelstudio-segment-toevoegen-beautysalon-rendement.jpg": "/images/blog/nagelstudio-segment-toevoegen-beautysalon-rendement-2.jpg",
    "/images/blog/nfc-qr-review-kaart-salon-google-reviews.jpg": "/images/blog/nfc-qr-review-kaart-salon-google-reviews-2.jpg",
    "/images/blog/no-show-beleid-salon-opstellen.jpg": "/images/blog/no-show-beleid-salon-opstellen-2.jpg",
    "/images/blog/no-shows-beautysalon-aanpakken.jpg": "/images/blog/no-shows-beautysalon-aanpakken-2.jpg",
    "/images/blog/no-shows-salon-behandelingen-gemist.jpg": "/images/blog/no-shows-salon-behandelingen-gemist-2.jpg",
    "/images/blog/online-agenda-salon-7-functies.jpg": "/images/blog/online-agenda-salon-7-functies-2.jpg",
    "/images/blog/online-boekingsformulier-fouten-salon-conversie.jpg": "/images/blog/online-boekingsformulier-fouten-salon-conversie-2.jpg",
    "/images/blog/pedicure-voet-spa-wellness-niche-salon-2026.jpg": "/images/blog/pedicure-voet-spa-wellness-niche-salon-2026-2.jpg",
    "/images/blog/permanente-make-up-pmu-microblading-beauty-salon-vergunning.jpg": "/images/blog/permanente-make-up-pmu-microblading-beauty-salon-vergunning-2.jpg",
    "/images/blog/personal-branding-stylist-salon-volle-agenda.jpg": "/images/blog/personal-branding-stylist-salon-volle-agenda-2.jpg",
    "/images/blog/personeel-behouden-salon-verloop-voorkomen.jpg": "/images/blog/personeel-behouden-salon-verloop-voorkomen-2.jpg",
    "/images/blog/personeel-vinden-salon-2026.jpg": "/images/blog/personeel-vinden-salon-2026-2.jpg",
    "/images/blog/portfolio-beautysalon-opbouwen-klanten.jpg": "/images/blog/portfolio-beautysalon-opbouwen-klanten-2.jpg",
    "/images/blog/review-borden-of-kaartjes-salon-wat-werkt.jpg": "/images/blog/review-borden-of-kaartjes-salon-wat-werkt-2.jpg",
    "/images/blog/review-reminders-salon-hoeveel-berichten.jpg": "/images/blog/review-reminders-salon-hoeveel-berichten-2.jpg",
    "/images/blog/review-timing-salon-beste-moment.jpg": "/images/blog/review-timing-salon-beste-moment-2.jpg",
    "/images/blog/reviews-automatiseren-beautysalon.jpg": "/images/blog/reviews-automatiseren-beautysalon-2.jpg",
    "/images/blog/reviews-beantwoorden-salon-ai-templates.jpg": "/images/blog/reviews-beantwoorden-salon-ai-templates-2.jpg",
    "/images/blog/reviews-beautysalon-automatisch-verzamelen.jpg": "/images/blog/reviews-beautysalon-automatisch-verzamelen-2.jpg",
    "/images/blog/robot-doet-nagels-sneller.jpg": "/images/blog/robot-doet-nagels-sneller-2.jpg",
    "/images/blog/salon-24-7-bereikbaar-avondboekingen-opvangen.jpg": "/images/blog/salon-24-7-bereikbaar-avondboekingen-opvangen-2.jpg",
    "/images/blog/salon-klantbehoud-automatisering.jpg": "/images/blog/salon-klantbehoud-automatisering-2.jpg",
    "/images/blog/salon-leads-opvolgen-automatisch.jpg": "/images/blog/salon-leads-opvolgen-automatisch-2.jpg",
    "/images/blog/salon-leads-opvolgen-nieuwe-klanten-winnen.jpg": "/images/blog/salon-leads-opvolgen-nieuwe-klanten-winnen-2.jpg",
    "/images/blog/salon-pos-software-kassasysteem-eisen.jpg": "/images/blog/salon-pos-software-kassasysteem-eisen-2.jpg",
    "/images/blog/salon-upsells-6-manieren-hogere-besteding.jpg": "/images/blog/salon-upsells-6-manieren-hogere-besteding-2.jpg",
    "/images/blog/salon-vindbaar-chatgpt-ai-search.jpg": "/images/blog/salon-vindbaar-chatgpt-ai-search-2.jpg",
    "/images/blog/salonautomatisering-uren-per-week-terugwinnen.jpg": "/images/blog/salonautomatisering-uren-per-week-terugwinnen-2.jpg",
    "/images/blog/samenwerken-als-beautysalon-partnerschappen.png": "/images/blog/samenwerken-als-beautysalon-partnerschappen-2.png",
    "/images/blog/schema-markup-salon-openingstijden-behandeltijden.jpg": "/images/blog/schema-markup-salon-openingstijden-behandeltijden-2.jpg",
    "/images/blog/schoonheidssalon-avondbezoekers-vasthouden.jpg": "/images/blog/schoonheidssalon-avondbezoekers-vasthouden-2.jpg",
    "/images/blog/schoonheidssalon-leads-opvolgen-dm-naar-boeking.jpg": "/images/blog/schoonheidssalon-leads-opvolgen-dm-naar-boeking-2.jpg",
    "/images/blog/schoonheidssalon-of-kapsalon-google-categorie.jpg": "/images/blog/schoonheidssalon-of-kapsalon-google-categorie-2.jpg",
    "/images/blog/schoonheidssalon-vindbaar-google-tips.jpg": "/images/blog/schoonheidssalon-vindbaar-google-tips-2.jpg",
    "/images/blog/social-media-voor-salons.jpg": "/images/blog/social-media-voor-salons-2.jpg",
    "/images/blog/social-media-voor-salons.png": "/images/blog/social-media-voor-salons-2.jpg",
    "/images/blog/specialisatie-salon-meer-klanten.jpg": "/images/blog/specialisatie-salon-meer-klanten-2.jpg",
    "/images/blog/stadspaginas-beautysalon-ranken-per-stad.jpg": "/images/blog/stadspaginas-beautysalon-ranken-per-stad-2.jpg",
    "/images/blog/tiktok-voor-beauty-salons-video-volle-agenda.jpg": "/images/blog/tiktok-voor-beauty-salons-video-volle-agenda-2.jpg",
    "/images/blog/treatwell-alternatief-beautysalon.jpg": "/images/blog/treatwell-alternatief-beautysalon-2.jpg",
    "/images/blog/treatwell-salonized-eigen-systeem-3-beslismomenten.jpg": "/images/blog/treatwell-salonized-eigen-systeem-3-beslismomenten-2.jpg",
    "/images/blog/upselling-salon-meer-omzet.jpg": "/images/blog/upselling-salon-meer-omzet-2.jpg",
    "/images/blog/upselling-salon-meer-verdienen-per-klant.jpg": "/images/blog/upselling-salon-meer-verdienen-per-klant-2.jpg",
    "/images/blog/voice-ai-agenda-koppelen-salon.jpg": "/images/blog/voice-ai-agenda-koppelen-salon-2.jpg",
    "/images/blog/voice-ai-vs-antwoorddienst-salons-roi.jpg": "/images/blog/voice-ai-vs-antwoorddienst-salons-roi-2.jpg",
    "/images/blog/voice-ai-vs-voicemail-salon.jpg": "/images/blog/voice-ai-vs-voicemail-salon-2.jpg",
    "/images/blog/wachtlijst-beautysalon-annuleringen-opvangen.jpg": "/images/blog/wachtlijst-beautysalon-annuleringen-opvangen-2.jpg",
    "/images/blog/wat-kost-ai-automatisering-salon-roi.jpg": "/images/blog/wat-kost-ai-automatisering-salon-roi-2.jpg",
    "/images/blog/wat-moet-salon-chatbot-kunnen.jpg": "/images/blog/wat-moet-salon-chatbot-kunnen-2.jpg",
    "/images/blog/welkom-mailflow-nieuwe-salonklanten.jpg": "/images/blog/welkom-mailflow-nieuwe-salonklanten-2.jpg",
    "/images/blog/wenkbrauwen-wimpers-lift-extensions-microblading-beauty-salon-specialisme.jpg": "/images/blog/wenkbrauwen-wimpers-lift-extensions-microblading-beauty-salon-specialisme-2.jpg",
    "/images/blog/whatsapp-chatbot-salon-avondaanvragen-opvangen.jpg": "/images/blog/whatsapp-chatbot-salon-avondaanvragen-opvangen-2.jpg",
    "/images/blog/whatsapp-herinneringen-chatbot-salon-klantreis.jpg": "/images/blog/whatsapp-herinneringen-chatbot-salon-klantreis-2.jpg",
    "/images/blog/workflow-automatisering-salon-5-roi-workflows.jpg": "/images/blog/workflow-automatisering-salon-5-roi-workflows-2.jpg"
};

function getSupportImage(heroImage: string): string {
    return cardHovers[heroImage] || "";
}

export default function BlogGrid({ posts, clusters }: BlogGridProps) {
    const [activeCluster, setActiveCluster] = useState<string>("all");

    const filteredPosts = useMemo(() => {
        if (activeCluster === "all") return posts;
        return posts.filter((post) => post.cluster === activeCluster);
    }, [posts, activeCluster]);

    return (
        <>
            {/* Filter buttons */}
            <div className="flex flex-wrap gap-2 justify-center mb-10">
                <button
                    onClick={() => setActiveCluster("all")}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                        activeCluster === "all"
                            ? "bg-[var(--secondary)] text-white shadow-md"
                            : "bg-[var(--secondary)]/10 text-[var(--foreground-accent)] hover:bg-[var(--secondary)]/20"
                    }`}
                >
                    Alles ({posts.length})
                </button>
                {clusters.map((cluster) => (
                    <button
                        key={cluster.id}
                        onClick={() => setActiveCluster(cluster.id)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                            activeCluster === cluster.id
                                ? "bg-[var(--secondary)] text-white shadow-md"
                                : "bg-[var(--secondary)]/10 text-[var(--foreground-accent)] hover:bg-[var(--secondary)]/20"
                        }`}
                    >
                        {cluster.label} ({cluster.count})
                    </button>
                ))}
            </div>

            {/* Post grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredPosts.map((post) => (
                    <div
                        key={post.slug}
                        className="group flex flex-col h-full border border-[var(--card-border)] bg-[var(--card-background)] rounded-2xl overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                    >
                        <Link
                            href={`/blog/${post.slug}`}
                            className="blog-card-img relative w-full overflow-hidden"
                        >
                            <Image
                                src={post.image} sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                                alt={post.title}
                                aria-describedby={post.aiImage ? aiLabelId(post.image) : undefined}
                                fill
                                className="object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                            {getSupportImage(post.image) && (
                                <img
                                    src={getSupportImage(post.image)}
                                    alt={post.title}
                                    aria-describedby={post.aiImage ? aiLabelId(post.image) : undefined}
                                    loading="lazy"
                                    className="absolute inset-0 z-10 w-full h-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                                />
                            )}
                            {post.aiImage && <AiLabel id={aiLabelId(post.image)} />}
                        </Link>
                        <div className="flex flex-col flex-grow p-6">
                            <div className="flex gap-2 mb-3 flex-wrap">
                                {post.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="text-xs font-semibold text-[var(--secondary)] bg-[var(--secondary)]/10 px-2 py-1 rounded-full"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                            <Link href={`/blog/${post.slug}`}>
                                <h2 className="text-xl font-bold mb-3 text-[var(--foreground)] group-hover:text-[var(--secondary)] transition-colors line-clamp-2">
                                    {post.title}
                                </h2>
                            </Link>
                            <p className="text-[var(--foreground-accent)] text-sm mb-4 line-clamp-3">
                                {post.excerpt}
                            </p>
                            <div className="mt-auto flex items-center justify-between text-xs text-[var(--foreground-accent)]">
                                <span>
                                    {new Date(post.date).toLocaleDateString("nl-NL", { timeZone: "Europe/Amsterdam",
                                        year: "numeric",
                                        month: "long",
                                        day: "numeric",
                                    })}
                                </span>
                                {post.author && (
                                    <div className="flex items-center gap-2">
                                        <Image
                                            src={post.author.image}
                                            alt={post.author.name}
                                            width={24}
                                            height={24}
                                            className="rounded-full"
                                        />
                                        <span>{post.author.name}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {filteredPosts.length === 0 && (
                <p className="text-center text-[var(--foreground-accent)] py-12">
                    Geen artikelen gevonden in deze categorie.
                </p>
            )}
        </>
    );
}
