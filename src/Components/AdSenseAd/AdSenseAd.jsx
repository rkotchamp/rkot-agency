import { useEffect, useRef } from "react";
import "./AdSenseAd.css";

const adsenseClient =
  import.meta.env.VITE_ADSENSE_CLIENT || "ca-pub-8426590917331555";
const articleAdSlot = import.meta.env.VITE_ADSENSE_ARTICLE_SLOT;
const adsenseScriptId = "google-adsense-script";

function AdSenseAd() {
  const adRef = useRef(null);
  const isConfigured = Boolean(adsenseClient && articleAdSlot);

  useEffect(() => {
    if (!isConfigured || !adRef.current) {
      return undefined;
    }

    const requestAd = () => {
      if (!adRef.current || adRef.current.dataset.adsenseInitialized) {
        return;
      }

      try {
        window.adsbygoogle = window.adsbygoogle || [];
        window.adsbygoogle.push({});
        adRef.current.dataset.adsenseInitialized = "true";
      } catch (error) {
        console.error("Unable to load the AdSense ad unit.", error);
      }
    };

    const existingScript = document.getElementById(adsenseScriptId);
    if (existingScript) {
      requestAd();
      return undefined;
    }

    const script = document.createElement("script");
    script.id = adsenseScriptId;
    script.async = true;
    script.crossOrigin = "anonymous";
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseClient}`;
    script.addEventListener("load", requestAd, { once: true });
    document.head.appendChild(script);

    return () => script.removeEventListener("load", requestAd);
  }, [isConfigured]);

  return (
    <aside className="article-ad" aria-label="Advertisement">
      <span className="article-ad__label">Advertisement</span>
      {isConfigured ? (
        <ins
          ref={adRef}
          className="adsbygoogle article-ad__slot"
          style={{ display: "block" }}
          data-ad-client={adsenseClient}
          data-ad-slot={articleAdSlot}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      ) : (
        <div className="article-ad__placeholder">
          Ad space reserved
        </div>
      )}
    </aside>
  );
}

export default AdSenseAd;
