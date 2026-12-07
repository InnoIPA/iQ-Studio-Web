# Changelog

All notable changes to the iQ-Studio website and documentation (`iQ-Studio-Web`) are recorded here.

The site mirrors the main [iQ-Studio](https://github.com/InnoIPA/iQ-Studio) repository, whose release history (v0.0.1 – v0.0.13) lives there.

## [1.0.1] - 2026-12-07

### Added
- Second Google Tag Manager container (GTM-PLSGX648) on all pages, alongside the existing one

## [1.0.0] - 2026-12-03

First public release of the iQ-Studio website and documentation.

### Added
- Home, About and Product pages, with navigation menus, a Contact button and a responsive layout
- Documentation hub covering Starting Guides, Demos, SDKs, Model Deploy, Benchmarks and AVL
- IQ-8275 benchmark page and a platform switch (IQ-9075 / IQ-8275)
- Camera Adapter Boards and Embedded Peripheral Modules AVL pages
- Search and Open Graph thumbnail
- Google Tag Manager and click tracking

### Changed
- Benchmarks grouped by platform; Perception benchmark renamed to EXMP-Q911 vs NVIDIA Jetson AGX Orin
- Updated IQ-8275 SKUs and TOPS
- Synced with iQ-Studio v0.0.13 and v1.0.0 content
- Removed the unused `yolo26` Model Deploy page, replaced by Detect

### Fixed
- Mobile layout and overflow issues on several pages
- Shared navigation and footer sync
- Collapsible sidebar groups on Benchmarks and Model Deploy
- Hash-based table-of-contents scrolling for IDs starting with a digit

### Documentation
- README rewritten for a public audience, with logo, tagline and page overview
