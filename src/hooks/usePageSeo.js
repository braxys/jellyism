import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SITE_META, getRouteSeo, getSiteUrl } from '../utils/seoConfig.js';

function setMetaTag(selector, attrName, attrValue, content) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonical(url) {
  let el = document.head.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', url);
}

export function usePageSeo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const route = getRouteSeo(pathname);
    const siteUrl = getSiteUrl();
    const canonicalUrl = route.path === '/' ? `${siteUrl}/` : `${siteUrl}${route.path}`;
    const ogImageUrl = `${siteUrl}${SITE_META.ogImagePath}`;

    document.title = route.title;
    setCanonical(canonicalUrl);
    setMetaTag('meta[name="description"]', 'name', 'description', route.description);
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', route.title);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', route.description);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMetaTag('meta[property="og:image"]', 'property', 'og:image', ogImageUrl);
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', route.title);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', route.description);
    setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', ogImageUrl);
  }, [pathname]);
}

export function RouteSeo() {
  usePageSeo();
  return null;
}
