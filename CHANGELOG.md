# Changelog

All notable changes to the iQ-Studio website and documentation in this repository (`iQ-Studio-Web`) are recorded here.

This site mirrors the content of the main [iQ-Studio](https://github.com/InnoIPA/iQ-Studio) repository, whose own release history (v0.0.1 – v0.0.13) lives there. This file tracks the website-side changes, starting with v1.0.0.

Format: changes are grouped under **Added**, **Changed**, **Fixed** and **Documentation**. Commit hashes are given for reference.

## [1.0.0] - 2026-12-03

### Added
- Initial commit of the iQ-Studio web docs (`9a1c566`)
- Add an `index.html` entry that redirects to the home page (`6a381a4`)
- Add Google Tag Manager and copy/search tracking events (`e93b46d`)
- Add an Open Graph thumbnail and replace the partner strip with a generic tagline (`92d42f5`)
- Track copy context, search result clicks and docs link clicks (`73d8f08`)
- Track contact and product link clicks (`ba6c737`)
- Add About and Product pages with a team carousel and hardware catalog (`6b6d3e7`)
- Add navigation dropdown menus, a floating Contact button and a responsive shell (`884479e`)
- Update team names, notes and companion illustrations on the About page (`cafe91d`)

### Changed
- Rename pages and organize them into folders (`4428868`)
- Configure the custom domain (CNAME) (`1530b2d`, `076f612`, `a68244b`, `8a73d9d`)
- Group Benchmarks by platform, add BSP Version, and remove the iqs-launcher page (`02ae78e`)
- Sync Model Deploy and iQ-Foundry benchmarks with iQ-Studio main (`70c2fa2`)
- Sync the site with iQ-Studio v0.0.13 (`eab7ec4`):
  - Add the IQ-8275 benchmark page and a platform switch (IQ-9075 / IQ-8275) on Benchmarks
  - Group benchmarks by platform and align page and sidebar names with the GitHub names
  - Split AVL into overview, GMSL, MIPI, Camera Adapter Boards and Embedded Peripheral Modules, plus the missing-firmware how-to
  - Add the APEX-A100 product link to the Q911 Quick Start
  - Fix image and file paths that moved in the GitHub repo
  - List the new AVL pages and the iQ-Foundry Model Selection Guide on Get Started
- Update IQ-8275 SKUs and TOPS across the navigation and Product page (`ee992f5`)
- Sync the site with iQ-Studio v1.0.0:
  - Rename the Perception benchmark to EXMP-Q911 vs NVIDIA Jetson AGX Orin, including the page title, meta, TOC anchor and search index
  - Add a space between numbers and units (32 GB, 36 GB, 60 W)
  - Use the Warning label on the iqs-vlm stop-the-demo note
  - Remove the unused `yolo26` Model Deploy page, replaced by Detect

### Fixed
- Use `getElementById` for hash lookups so ids starting with a digit no longer break TOC scroll tracking (`bbae4a7`)
- Send `search_result_click` when a search result is chosen (`aa189f1`)
- Update About page notes and tighten the mobile layout on the home page (`ecbf2b3`)
- Sync the shared navigation and footer; handle CRLF line endings in `build.js` (`9acb537`)
- Restore images that were removed or moved on iQ-Studio main (`4f0a55a`)
- Stop mobile overflow on the Benchmarks and Architecture pages (`905c390`)
- Restore collapsible sidebar groups on the Benchmarks and Model Deploy pages (`1188bc0`)

### Documentation
- Add README (`5e5e16a`)
- Rewrite the README for a public audience (`504c3a5`)
- Rewrite the README with logo, tagline and a per-page overview with screenshots (`29d185c`)
- Rename the README title to iQ-Studio-Web (`8becbf8`)
- Add the website link to the README (`4b8dcd3`)
