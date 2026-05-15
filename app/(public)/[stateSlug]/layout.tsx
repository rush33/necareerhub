import Script from "next/script";

export default function StateSlugLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Script
        async
        crossOrigin="anonymous"
        src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5443883642969751"
        strategy="afterInteractive"
      />
      {children}
    </>
  );
}
