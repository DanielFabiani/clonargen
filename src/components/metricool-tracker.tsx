"use client";

import Script from "next/script";

export function MetricoolTracker() {
  return (
    <Script
      id="metricool-tracker"
      strategy="afterInteractive"
      src="https://tracker.metricool.com/resources/be.js"
      onLoad={() => {
        (window as any).beTracker.t({ hash: "8f492ba01b14ccde82cd009ca80e4c6f" });
      }}
    />
  );
}
