import { supabase } from "../lib/database/supabaseClient";


interface NetworkGeoInfo {
    ip: string | null;
    country: string | null;
    city: string | null;
    isp: string | null;
}

function getOrCreateVisitorId(): string {
    const storageKey = "portfolio_visitor_uid";
    try {
        let uid = localStorage.getItem(storageKey);
        if (!uid) {
            uid =
                typeof crypto !== "undefined" && "randomUUID" in crypto
                    ? crypto.randomUUID()
                    : `${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
            localStorage.setItem(storageKey, uid);
        }
        return uid;
    } catch {
        return "no-storage-visitor";
    }
}

async function fetchNetworkGeo(): Promise<NetworkGeoInfo> {
    try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 3000);

        const res = await fetch("https://ipapi.co/json/", {
            signal: controller.signal,
        });
        clearTimeout(timeoutId);

        if (!res.ok) {
            return { ip: null, country: null, city: null, isp: null };
        }

        const data = await res.json();
        return {
            ip: data.ip ?? null,
            country: data.country_name ?? null,
            city: data.city ?? null,
            isp: data.org ?? null,
        };
    } catch {
        return { ip: null, country: null, city: null, isp: null };
    }
}

export async function trackPageVisit(): Promise<void> {
    if (typeof window === "undefined") return;

    const uid = getOrCreateVisitorId();
    const userAgent = navigator.userAgent || "unknown";
    const browserLanguage = navigator.language || "unknown";
    const screenResolution = `${window.screen.width}x${window.screen.height}`;
    const referrer = document.referrer || "direct";
    const path = window.location.pathname || "/";

    const geo = await fetchNetworkGeo();

    // Combina UID persistente + IP (si está disponible) + UA para identificar al mismo visitante
    const visitorKey = geo.ip ? `${uid}|${geo.ip}` : `${uid}|${userAgent.slice(0, 80)}`;

    const { error } = await supabase.rpc("record_page_visit", {
        p_visitor_key: visitorKey,
        p_ip_address: geo.ip,
        p_country: geo.country,
        p_city: geo.city,
        p_isp: geo.isp,
        p_user_agent: userAgent,
        p_browser_language: browserLanguage,
        p_screen_resolution: screenResolution,
        p_referrer: referrer,
        p_path: path,
    });

    if (error) {
        console.error("Error al registrar visita:", error.message);
    }
}