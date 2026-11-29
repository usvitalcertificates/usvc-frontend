import { Analytics } from "./analytics";
import { OpenAIAnalytics } from "./openai-analytics";
import { organizationLd, SeoJsonLd } from "./seo-json-ld";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

const GTM_ID = "GTM-KC8LVCXR";

/**
 * Public header/footer, Organization JSON-LD and (optionally) analytics.
 * Analytics is decided per area, not per request: the `(site)` layout and the
 * public 404 enable it from `ANALYTICS_ENABLED`; the private recovery area
 * (`/resume`) never does. Staff routes do not use this component.
 */
export function PublicChrome({
  analytics,
  children,
}: {
  analytics: boolean;
  children: React.ReactNode;
}) {
  const analyticsEnabled = analytics && process.env.ANALYTICS_ENABLED === "true";
  return (
    <>
      {analyticsEnabled ? (
        <>
          <script
            id="usvc-gtm"
            dangerouslySetInnerHTML={{
              __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`,
            }}
          />
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
              title="Google Tag Manager"
            />
          </noscript>
        </>
      ) : null}
      <SeoJsonLd value={organizationLd} />
      <Analytics enabled={analyticsEnabled} />
      <OpenAIAnalytics
        enabled={analyticsEnabled}
        pixelId={analyticsEnabled ? process.env.OPENAI_ADS_PIXEL_ID : undefined}
        debug={process.env.OPENAI_ADS_PIXEL_DEBUG === "true"}
      />
      <SiteHeader />
      {children}
      <SiteFooter />
    </>
  );
}
