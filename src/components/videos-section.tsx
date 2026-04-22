import { useTranslations } from "next-intl";

function getYouTubeEmbedUrl(url: string) {
  if (!url) return "";
  const regExp =
    /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = url.match(regExp);
  if (match && match[2].length === 11) {
    return `https://www.youtube.com/embed/${match[2]}`;
  }
  return url;
}

export function VideosSection() {
  const t = useTranslations("VideosSection");

  // Reemplaza estos enlaces por los de tus videos en YouTube
  const video1 = "https://www.youtube.com/watch?v=kPffyKcegL8";
  const video2 = "https://www.youtube.com/watch?v=NXJyEv5ffmk";

  return (
    <section className="flex flex-col gap-8 py-16 md:py-24">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-12 px-4 md:grid-cols-2 md:gap-8 lg:px-0">
        <div className="flex flex-col gap-6">
          {/* Video 1 */}
          <div className="flex w-full flex-col items-center justify-center gap-4 text-center">
            <h3 className="text-xl font-bold md:text-3xl lg:min-h-12">
              {t("titleVideo1")}
            </h3>
          </div>
          <div className="relative aspect-video w-full overflow-hidden rounded-2xl shadow-lg">
            {video1 ? (
              <iframe
                className="h-full w-full object-contain"
                src={getYouTubeEmbedUrl(video1)}
                title={t("titleVideo1")}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture;"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              ></iframe>
            ) : (
              <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                {t("titleVideo1")}
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-6">
          {/* Video 2 */}
          <div className="flex w-full flex-col items-center justify-center gap-4 text-center">
            <h3 className="text-xl font-bold md:text-3xl lg:min-h-12">
              {t("titleVideo2")}
            </h3>
          </div>
          <div className="relative aspect-video w-full overflow-hidden rounded-2xl shadow-lg">
            {video2 ? (
              <iframe
                className="h-full w-full object-contain"
                src={getYouTubeEmbedUrl(video2)}
                title={t("titleVideo2")}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture;"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              ></iframe>
            ) : (
              <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                {t("titleVideo2")}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
