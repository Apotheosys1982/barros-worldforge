# BARROS WorldForge

<p align="center">
<a href="CONTRACT.md"><img src="docs/badges/api.svg" alt="Read Contract"></a>
<a href="BLACKBOX.json"><img src="docs/badges/proof.svg" alt="Inspect Evidence"></a>
<a href="CHANGELOG.md"><img src="docs/badges/history.svg" alt="See Changes"></a>
</p>

Compose seeded atmosphere and terrain silhouettes with a reversible Three.js resource lifetime.

Call createAtmosphere(scene, settings, seed), attach optional addHorizon(root, palette, seed, extent), then tick(elapsed,camera). Supply enabled, fog, visibility, zenith, horizon, cloudCoverage and cloudMotion. Call disposeTree on an exclusively owned subtree before removal. Restore fog separately. This is the environment subset. Navigation, motion and authored worlds retain their original owners.

### Reproduce

Use Node 22. Run `npm ci --ignore-scripts --no-audit` then `npm test` from the release checkout. Check the package digest against SHA256SUMS before local installation. See [implementation origins](LINEAGE.json) and [terms](NOTICE.md).
