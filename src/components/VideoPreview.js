import { useBlockProps } from "@wordpress/block-editor";
import play from "../assets/icons-play.png";

export default function VideoPreview({
    youtubeData,
    customImage,
    isCustomImage,
    imgAspectRatio,
    videoAspectRatio,
    setAttributes,
}) {
    const blockProps = useBlockProps({
        style: {
            "--img-aspect-ratio": imgAspectRatio,
            "--video-aspect-ratio": videoAspectRatio,
        },
        "data-youtube-id": youtubeData.id,
    });

    return (
        <div {...blockProps}>
            <figure>
                <img
                    className="thumb"
                    src={
                        isCustomImage && customImage.url
                            ? customImage.url
                            : youtubeData.thumbnail
                    }
                    alt={
                        isCustomImage
                            ? customImage.alt || "Custom YouTube thumbnail"
                            : "YouTube video thumbnail"
                    }
                    onError={(event) => {
                        if (!isCustomImage && youtubeData.id) {
                            event.currentTarget.onerror = null;
                            event.currentTarget.src = `https://img.youtube.com/vi/${youtubeData.id}/hqdefault.jpg`;
                        }
                    }}
                />

                <div
                    className="overlay"
                    role="button"
                    tabIndex={0}
                    aria-label="Play YouTube video"
                    onClick={() => setAttributes({ isClicked: true })}
                    onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                            event.preventDefault();
                            setAttributes({ isClicked: true });
                        }
                    }}
                >
                    <img src={play} alt="" width={64} height={64} />
                </div>
            </figure>
        </div>
    );
}
