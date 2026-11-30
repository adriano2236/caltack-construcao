import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { metadata, netlifyUrl, routeUrl } from "../seo";

export default function PageMetadata() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.replace(/\/+$/, "").toLowerCase() || "/";
    const { title, description } = Object.hasOwn(metadata, path) ? metadata[path] : metadata["/"];
    document.title = title;
    document.querySelector('meta[name="description"]').content = description;

    if (import.meta.env.MODE !== "github-pages") {
      const url = routeUrl(Object.hasOwn(metadata, path) ? path : "/", netlifyUrl);
      document.querySelector('link[rel="canonical"]').href = url;
      document.querySelector('meta[property="og:url"]').content = url;
      document.querySelector('meta[property="og:title"]').content = title;
      document.querySelector('meta[property="og:description"]').content = description;
    }
  }, [pathname]);

  return null;
}
