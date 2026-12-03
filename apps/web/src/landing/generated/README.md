# Framer landing page snapshot

`home.json` is the home page tree and the design tokens it references, exported from the Framer project with Unframer. `framer-modules/` contains the bundled components referenced by that tree and the SmoothScroll component. Each browser module keeps its Framer component ID as its filename and imports the runtime from `unframer`.

The snapshot is checked in so local development and CI can build without an authenticated Framer connection. The exported components still reference public Framer CDN assets at runtime. Apply content and routing changes in `../bankai-content.ts` and landing page styling in the React components. When refreshing the export, update the data and matching component bundles together.
