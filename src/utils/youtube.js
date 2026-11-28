
/**
 * Extracts and validates a YouTube video ID from a URL.
 *
 * Supports:
 * - youtu.be
 * - youtube.com/watch?v=
 * - youtube.com/embed/
 * - youtube.com/shorts/
 * - youtube.com/live/
 */
export const getYouTubeID = (url) => {
    try {
        const value = url.trim();

        if (!value) {
            return "";
        }

        const parsedUrl = new URL(
            /^https?:\/\//i.test(value) ? value : `https://${value}`,
        );

        const hostname = parsedUrl.hostname.replace(/^www\./, "");

        let videoId = "";

        if (hostname === "youtu.be") {
            videoId = parsedUrl.pathname.split("/").filter(Boolean)[0] || "";
        } else if (
            [
                "youtube.com",
                "m.youtube.com",
                "music.youtube.com",
                "youtube-nocookie.com",
            ].includes(hostname)
        ) {
            if (parsedUrl.pathname === "/watch") {
                videoId = parsedUrl.searchParams.get("v") || "";
            } else {
                const match = parsedUrl.pathname.match(
                    /^\/(?:embed|shorts|live)\/([\w-]{11})/,
                );

                videoId = match ? match[1] : "";
            }
        }

        return /^[\w-]{11}$/.test(videoId) ? videoId : "";
    } catch {
        return "";
    }
};

export const getYouTubeThumbnail = (videoId, quality = "hqdefault") => {
    const allowedQualities = [
        "default",
        "mqdefault",
        "hqdefault",
        "sddefault",
        "maxresdefault",
    ];

    const selectedQuality = allowedQualities.includes(quality)
        ? quality
        : "hqdefault";

    return `https://img.youtube.com/vi/${videoId}/${selectedQuality}.jpg`;
};