/**
 * React hook that is used to mark the block wrapper element.
 * It provides all the necessary props like the class name.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-block-editor/#useblockprops
 */
import { InspectorControls } from "@wordpress/block-editor";
import { PanelBody } from "@wordpress/components";

import YouTubeUrlControl from "../components/YouTubeUrlControls";
import CustomThumbnail from "../components/CustomThumbnail";
import AspectRatioControl from "../components/AspectRatioControl";
import VideoPreview from "../components/VideoPreview";

/**
 * Lets webpack process CSS, SASS or SCSS files referenced in JavaScript files.
 * Those files can contain any CSS code that gets applied to the editor.
 *
 * @see https://www.npmjs.com/package/@wordpress/scripts#using-css
 */

/**
 * The edit function describes the structure of your block in the context of the
 * editor. This represents what the editor will render when the block is used.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-edit-save/#edit
 *
 * @return {Element} Element to render.
 */
export default function Edit({ attributes, setAttributes }) {
	const {
		youtubeData,
		thumbnailQuality,
		customImage,
		isCustomImage,
		imgAspectRatio,
		videoAspectRatio,
	} = attributes;

	return (
		<>
			<InspectorControls>
				<PanelBody title="YouTube Settings">
					<YouTubeUrlControl
						youtubeData={youtubeData}
						thumbnailQuality={thumbnailQuality}
						setAttributes={setAttributes}
					/>
				</PanelBody>

				<CustomThumbnail
					customImage={customImage}
					isCustomImage={isCustomImage}
					setAttributes={setAttributes}
				/>

				<AspectRatioControl
					imgAspectRatio={imgAspectRatio}
					videoAspectRatio={videoAspectRatio}
					setAttributes={setAttributes}
				/>
			</InspectorControls>

			<VideoPreview
				youtubeData={youtubeData}
				customImage={customImage}
				isCustomImage={isCustomImage}
				imgAspectRatio={imgAspectRatio}
				videoAspectRatio={videoAspectRatio}
				setAttributes={setAttributes}
			/>
		</>
	);
}
