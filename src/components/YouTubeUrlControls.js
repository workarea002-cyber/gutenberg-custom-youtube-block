import { useEffect, useState } from "react";
import { SelectControl, TextControl } from "@wordpress/components";
import { getYouTubeID, getYouTubeThumbnail } from "../utils/youtube";

const thumbnailQualityOptions = [
    { label: "Default", value: "default" },
    { label: "Medium (MQ)", value: "mqdefault" },
    { label: "High (HQ)", value: "hqdefault" },
    { label: "Standard (SD)", value: "sddefault" },
    { label: "Maximum Resolution", value: "maxresdefault" },
];

export default function YouTubeUrlControl({ youtubeData, thumbnailQuality, setAttributes }) {
    const [localYTUrl, setLocalYTUrl] = useState(youtubeData.url);
    const [ytError, setYTError] = useState(false);

    useEffect(() => {
        setLocalYTUrl(youtubeData.url);
        setYTError(false);
    }, [youtubeData.url]);

    const handleLinkInput = (newLink) => {
        setLocalYTUrl(newLink);

        if (!newLink.trim()) {
            setYTError(false);
            return;
        }

        const videoId = getYouTubeID(newLink);

        if (!videoId) {
            setYTError(true);
            return;
        }

        setAttributes({
            youtubeData: {
                ...youtubeData,
                id: videoId,
                thumbnail: getYouTubeThumbnail(videoId, thumbnailQuality),
                url: newLink.trim(),
            },
        });

        setYTError(false);
    };

    const handleQualityChange = (newQuality) => {
        setAttributes({
            thumbnailQuality: newQuality,
            youtubeData: {
                ...youtubeData,
                thumbnail: getYouTubeThumbnail(youtubeData.id, newQuality),
            },
        });
    };

    return (
        <>
            <TextControl
                __nextHasNoMarginBottom
                __next40pxDefaultSize
                label="YouTube URL"
                value={localYTUrl}
                onChange={handleLinkInput}
                placeholder="Enter YouTube URL"
            />

            {ytError && localYTUrl !== "" && (
                <p style={{ color: "red" }}>Invalid YouTube URL</p>
            )}

            <SelectControl
                label="Thumbnail Quality"
                value={thumbnailQuality}
                options={thumbnailQualityOptions}
                onChange={handleQualityChange}
                __next40pxDefaultSize
                __nextHasNoMarginBottom
            />
        </>
    );
}
