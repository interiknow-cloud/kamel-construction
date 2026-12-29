# Kamel Construction website

[Website](https://interiknow-cloud.github.io/kamel-construction/) · [Site editor](https://interiknow-cloud.github.io/kamel-construction/editor.html)

A responsive website and visual page editor for Kamel Construction, a general contractor specializing in masonry and concrete. The public pages are prebuilt HTML and work on GitHub Pages without a build service.

## Preview locally

Install Node.js, open a terminal in this folder and run:

    node start.cjs

Open http://localhost:8080 for the website and http://localhost:8080/editor.html for the editor. Use the editor password supplied for this project. The editor needs HTTPS or localhost.

## Edit the website

Open the editor, enter the password, and select a section. Edit its text and media in the settings panel. Drag section handles onto another section in the list or preview to reorder them, or use the arrow buttons. Drop a photo or video onto a supported preview section or project card to replace its media. Add sections with the Add section button. Desktop and Mobile switch the preview size. Drafts are saved in the current browser.

For photos, provide a description of what is visible. For videos, upload MP4 or WebM, provide a description, and add a WebVTT caption file for speech and meaningful sounds. Mark a video as silent only if it has no audio. Files must be under 90 MB each. Check all descriptions and captions before publishing.

## Publish with GitHub Pages

1. Create a GitHub repository and upload the contents of this folder to its root. Keep the `.nojekyll` file. Extract the ZIP first if using an exported copy.
2. In the repository, open Settings → Pages. Choose Deploy from a branch, select the branch and root folder, and save.
3. Once GitHub provides the site address, open the editor and enter that full address in Site settings → Published website URL. Include the repository path if present.
4. To publish future changes, choose Publish, enter the repository owner, name, branch, and a GitHub token with write access to that repository. The token is used for that request and is not saved by the editor. Publishing commits the current pages and uploaded files to that branch.

Export downloads a complete ZIP that can also be uploaded manually. Publishing requires an existing repository and branch. Changes may take a few minutes to appear on GitHub Pages.

## Editor access

The editor application is encrypted using the project password and is decrypted in the browser when opened. The public website files remain public. The password does not grant GitHub write access or make public repository content private. Keep the password and any GitHub token private.

To maintain the editor application itself, set `KAMEL_EDITOR_PASSWORD` in your shell and run `node editor-bundle.cjs decrypt editor-source.js`. Edit the resulting source and run `node editor-bundle.cjs encrypt editor-source.js` to rebuild the encrypted bundle. Remove the decrypted source from the published folder before uploading. Avoid committing passwords or tokens.

## Search and accessibility

The site includes page titles, descriptions, social sharing metadata and a 1200 × 630 preview image, local business structured data, descriptive image alternatives, a sitemap when the published URL is set, and a robots file. Search indexing and rankings are determined by search engines. After publishing, check the live pages and submit the sitemap in Google Search Console if desired.

The design includes semantic landmarks, a skip link, visible keyboard focus, a mobile menu that closes with Escape, responsive layouts, reduced-motion support and accessibility and privacy pages. Editor section controls also retain focus when sections move. Full ADA conformance requires ongoing testing of the live site and any new content. Review the privacy statement against actual business practices and verify captions, descriptions, keyboard use and color contrast whenever content changes. The public site uses no analytics or advertising cookies. Editor drafts use browser storage.

The initial project photos and a short silent video excerpt were selected from the supplied archive. The excerpt has a visible description and accessible video label. The original HEIC and MOV files are not included in the public site.
