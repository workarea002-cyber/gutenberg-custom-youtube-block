
import { PanelBody, SelectControl } from "@wordpress/components";

const aspectRatioOptions = [
    { label: "Default - 16/9", value: "16/9" },
    { label: "Standard - 4/3", value: "4/3" },
    { label: "Portrait - 3/4", value: "3/4" },
    { label: "Classic - 3/2", value: "3/2" },
    { label: "Classic Portrait - 2/3", value: "2/3" },
    { label: "Tall - 9/16", value: "9/16" },
    { label: "Square - 1/1", value: "1/1" },
];

export default function AspectRatioControl({
    imgAspectRatio,
    videoAspectRatio,
    setAttributes,
}) {
    return (
        <PanelBody title="Video Dimension">
            <SelectControl
                label="Image Aspect Ratio"
                value={imgAspectRatio}
                options={aspectRatioOptions}
                onChange={(newRatio) =>
                    setAttributes({ imgAspectRatio: newRatio })
                }
                __next40pxDefaultSize
                __nextHasNoMarginBottom
            />

            <SelectControl
                label="Video Aspect Ratio"
                value={videoAspectRatio}
                options={aspectRatioOptions}
                onChange={(newRatio) =>
                    setAttributes({ videoAspectRatio: newRatio })
                }
                __next40pxDefaultSize
                __nextHasNoMarginBottom
            />
        </PanelBody>
    );
}
