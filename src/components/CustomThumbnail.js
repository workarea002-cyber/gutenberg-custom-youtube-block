import { MediaUpload } from "@wordpress/block-editor";
import {
    PanelBody,
    Button,
    SelectControl,
    ToggleControl,
} from "@wordpress/components";

export default function CustomThumbnail({
    customImage,
    isCustomImage,
    setAttributes,
}) {
    const sizeOptions = Object.entries(customImage?.sizes || {}).map(
        ([key, data]) => ({
            label: `${key} (${data.width} x ${data.height})`,
            value: key,
        }),
    );

    const handleImageSelect = (image) => {
        const selectedSize = image.sizes?.full
            ? "full"
            : Object.keys(image.sizes || {})[0] || "";

        setAttributes({
            customImage: {
                id: image.id,
                url: image.sizes?.full?.url || image.url,
                alt: image.alt || "",
                sizes: image.sizes || {},
                selectedSize,
            },
        });
    };

    const handleImageDelete = () => {
        setAttributes({
            customImage: {
                id: 0,
                url: "",
                alt: "",
                sizes: {},
                selectedSize: "full",
            },
        });
    };

    const handleSizeChange = (newSize) => {
        const sizeData = customImage?.sizes?.[newSize];

        if (sizeData?.url) {
            setAttributes({
                customImage: {
                    ...customImage,
                    url: sizeData.url,
                    selectedSize: newSize,
                },
            });
        }
    };

    return (
        <PanelBody title="Custom Thumbnail">
            <ToggleControl
                __nextHasNoMarginBottom
                label="Custom Thumbnail"
                checked={isCustomImage}
                onChange={(newValue) => {
                    setAttributes({ isCustomImage: newValue });
                }}
            />

            {isCustomImage && (
                <>
                    <MediaUpload
                        title="Select Image"
                        allowedTypes={["image/jpeg", "image/png", "image/webp"]}
                        value={customImage.id}
                        onSelect={handleImageSelect}
                        render={({ open }) => {
                            if (!customImage.id) {
                                return (
                                    <Button
                                        className="components-button is-primary"
                                        onClick={open}
                                    >
                                        Select Image
                                    </Button>
                                );
                            }

                            return (
                                <>
                                    <img
                                        src={customImage.url}
                                        alt={customImage.alt || "Custom YouTube thumbnail"}
                                        onClick={open}
                                        style={{
                                            display: "block",
                                            width: "100%",
                                            height: "auto",
                                            cursor: "pointer",
                                            marginBottom: "12px",
                                        }}
                                    />

                                    <Button
                                        className="components-button is-secondary"
                                        onClick={handleImageDelete}
                                    >
                                        Delete Image
                                    </Button>
                                </>
                            );
                        }}
                    />

                    <SelectControl
                        label="Image Size"
                        value={customImage.selectedSize}
                        options={sizeOptions}
                        onChange={handleSizeChange}
                        __next40pxDefaultSize
                        __nextHasNoMarginBottom
                    />
                </>
            )}
        </PanelBody>
    );
}
