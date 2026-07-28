import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const targetUrl = searchParams.get("url");

    if (!targetUrl) {
      return NextResponse.json({ image: null }, { status: 400 });
    }

    // 1. YouTube handler
    const ytMatch = targetUrl.match(
      /(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w-]{11})/,
    );
    if (ytMatch && ytMatch[1]) {
      return NextResponse.json(
        { image: `https://img.youtube.com/vi/${ytMatch[1]}/hqdefault.jpg` },
        {
          headers: {
            "Cache-Control": "public, max-age=86400, s-maxage=86400",
          },
        },
      );
    }

    // 2. Spotify handler (using official oEmbed API)
    if (targetUrl.includes("spotify.com")) {
      try {
        const oembedRes = await fetch(
          `https://open.spotify.com/oembed?url=${encodeURIComponent(targetUrl)}`,
          { next: { revalidate: 86400 } },
        );
        if (oembedRes.ok) {
          const data = await oembedRes.json();
          if (data.thumbnail_url) {
            return NextResponse.json(
              { image: data.thumbnail_url },
              {
                headers: {
                  "Cache-Control": "public, max-age=86400, s-maxage=86400",
                },
              },
            );
          }
        }
      } catch (err) {
        console.error("Spotify oEmbed error:", err);
      }
    }

    // 3. Generic website HTML Open Graph parser
    const res = await fetch(targetUrl, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)",
      },
      next: { revalidate: 86400 },
    });

    if (res.ok) {
      const html = await res.text();
      const ogMatch =
        html.match(
          /<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i,
        ) ||
        html.match(
          /<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i,
        ) ||
        html.match(
          /<meta[^>]+name=["']twitter:image["'][^>]+content=["']([^"']+)["']/i,
        );

      if (ogMatch && ogMatch[1]) {
        let imageUrl = ogMatch[1].replace(/&amp;/g, "&");
        if (imageUrl.startsWith("/")) {
          const parsed = new URL(targetUrl);
          imageUrl = `${parsed.protocol}//${parsed.host}${imageUrl}`;
        }
        return NextResponse.json(
          { image: imageUrl },
          {
            headers: {
              "Cache-Control": "public, max-age=86400, s-maxage=86400",
            },
          },
        );
      }
    }

    return NextResponse.json({ image: null });
  } catch (error) {
    console.error("Error in og-preview API route:", error);
    return NextResponse.json({ image: null }, { status: 500 });
  }
}
