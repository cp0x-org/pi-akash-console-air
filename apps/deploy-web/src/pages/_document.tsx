import React from "react";
import type { DocumentHeadTagsProps } from "@mui/material-nextjs/v14-pagesRouter";
import { documentGetInitialProps, DocumentHeadTags } from "@mui/material-nextjs/v14-pagesRouter";
import type { DocumentContext } from "next/document";
import { Head, Html, Main, NextScript } from "next/document";

import { customColors } from "@src/utils/colors";

export default function MyDocument(props: DocumentHeadTagsProps) {
  return (
    <Html suppressHydrationWarning>
      <Head>
        {/* MUI */}
        <DocumentHeadTags {...props} />

        {/* PWA */}
        <link rel="shortcut icon" href="/favicon.ico" />
        <link rel="manifest" href="/manifest.json" crossOrigin="use-credentials" />
        <link rel="mask-icon" href="/safari-pinned-tab.svg" color={customColors.dark} />
        <meta name="msapplication-TileColor" content={customColors.dark} />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content={customColors.dark} />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <meta
          name="description"
          content="Open-source, self-custody Akash Console Air interface hosted by cp0x at akash.cp0x.com for deploying on the Akash Network with no geo-restrictions."
        />
        <link rel="canonical" href="https://akash.cp0x.com/" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://akash.cp0x.com/" />
        <meta property="og:title" content="Permissionless Akash Console Interface by cp0x" />
        <meta
          property="og:description"
          content="Open-source, self-custody Akash Console Air interface hosted by cp0x at akash.cp0x.com for deploying on the Akash Network with no geo-restrictions."
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebApplication",
              name: "Permissionless Akash Console Interface by cp0x",
              url: "https://akash.cp0x.com/",
              description:
                "Open-source, self-custody Akash Console Air interface hosted by cp0x for deploying workloads on the Akash Network with no geo-restrictions.",
              applicationCategory: "DeveloperApplication",
              operatingSystem: "Any",
              publisher: { "@type": "Organization", name: "cp0x", url: "https://cp0x.com" },
              sameAs: ["https://github.com/cp0x-org/pi-akash-console-air", "https://pi.cp0x.com/"]
            })
          }}
        />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@100;300;500;700;900&display=swap" rel="stylesheet" />
      </Head>
      <body>
        <Main />
        <noscript>
          <main style={{ maxWidth: 720, margin: "40px auto", padding: "0 16px", fontFamily: "system-ui, sans-serif", lineHeight: 1.5 }}>
            <h1>Permissionless Akash Console Interface by cp0x</h1>
            <p>
              Open-source, self-custody wallet UI for deploying workloads on the Akash Network, hosted by cp0x at{" "}
              <a href="https://akash.cp0x.com/">akash.cp0x.com</a> with no geo-restrictions.
            </p>
            <p>
              Part of <a href="https://pi.cp0x.com/">Permissionless Interfaces by cp0x</a>. Source code on{" "}
              <a href="https://github.com/cp0x-org/pi-akash-console-air">GitHub</a>.
            </p>
          </main>
        </noscript>
        <NextScript />
      </body>
    </Html>
  );
}

MyDocument.getInitialProps = async (ctx: DocumentContext) => {
  const finalProps = await documentGetInitialProps(ctx);
  return finalProps;
};
