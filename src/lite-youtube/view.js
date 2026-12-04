/**
 * Use this file for JavaScript code that you want to run in the front-end
 * on posts/pages that contain this block.
 *
 * When this file is defined as the value of the `viewScript` property
 * in `block.json` it will be enqueued on the front end of the site.
 *
 * Example:
 *
 * ```js
 * {
 *   "viewScript": "file:./view.js"
 * }
 * ```
 *
 * If you're not making any changes to this file because your project doesn't need any
 * JavaScript running in the front-end, then you should delete this file and remove
 * the `viewScript` property from `block.json`.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-metadata/#view-script
 */

/* eslint-disable no-console */
const loadYouTubeAPI = () => {
	if (window.YT && window.YT.Player) {
		return Promise.resolve();
	}

	return new Promise((resolve) => {
		const previousCallback = window.onYouTubeIframeAPIReady;

		window.onYouTubeIframeAPIReady = () => {
			if (typeof previousCallback === "function") {
				previousCallback();
			}

			resolve();
		};

		if (!document.querySelector(
			'script[src="https://www.youtube.com/iframe_api"]'
		)) {
			const script = document.createElement("script");
			script.src = "https://www.youtube.com/iframe_api";
			document.head.appendChild(script);
		}
	});
};

const initYouTubePlayer = (iframe) => {
	new YT.Player(iframe, {
		events: {
			onStateChange: (event) => {
				iframe.dispatchEvent(
					new CustomEvent("lite-youtube-state-change", {
						bubbles: true,
						detail: {
							state: event.data,
						},
					}),
				);
			},
		},
	});
};

const initLiteYouTube = () => {
	const ytBlocks = document.querySelectorAll(
		".wp-block-custom-block-lite-youtube",
	);

	ytBlocks.forEach((block) => {
		const overlay = block.querySelector(".overlay");
		const thumbnail = block.querySelector(".thumb");
		const id = block.dataset.youtubeId;
		const figure = block.querySelector("figure");

		if (!overlay || !id || !figure) return;

		if (thumbnail && block.dataset.customThumbnail !== "true") {
			thumbnail.addEventListener(
				"error",
				() => {
					const fallbackUrl = `https://img.youtube.com/vi/${id}/hqdefault.jpg`;

					if (thumbnail.src !== fallbackUrl) {
						thumbnail.src = fallbackUrl;
					}
				},
				{ once: true },
			);
		}

		let isIframeLoaded = false;

		const loadVideo = () => {
			if (isIframeLoaded) return;

			isIframeLoaded = true

			const iframe = document.createElement("iframe");

			iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&enablejsapi=1&origin=${encodeURIComponent(window.location.origin)}`;
			iframe.width = "560";
			iframe.height = "315";
			iframe.title = "YouTube video player";
			iframe.style.display = "block"
			iframe.frameBorder = "0";
			iframe.allow =
				"accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture, web-share";
			iframe.allowFullscreen = true;

			figure.replaceWith(iframe);

			loadYouTubeAPI().then(() => {
				initYouTubePlayer(iframe);
			});
		};

		overlay.addEventListener("click", (e) => {
			e.preventDefault();
			e.stopPropagation();
			loadVideo()
		});

		overlay.addEventListener("keydown", (e) => {
			if (e.key === "Enter" || e.key === " ") {
				e.preventDefault();
				loadVideo()
			}
		});
	});
}

if (document.readyState === "loading") {
	document.addEventListener("DOMContentLoaded", initLiteYouTube);
} else {
	initLiteYouTube()
}
/* eslint-enable no-console */
