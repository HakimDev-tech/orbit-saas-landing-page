import type { MetadataRoute } from "next";
const routes = ["/","/builder"];
export default function sitemap(): MetadataRoute.Sitemap { const base = "https://orbit-saas-landing-page.vercel.app"; return routes.map((route,index)=>({url:base+route,lastModified:new Date(),changeFrequency:route==="/"?"weekly":"monthly",priority:index===0?1:0.7})); }
