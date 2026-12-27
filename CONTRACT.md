# WorldForge 0.2.1-rc.1

Call createAtmosphere(scene, settings, seed), attach optional addHorizon(root, palette, seed, extent), then tick(elapsed,camera). Supply enabled, fog, visibility, zenith, horizon, cloudCoverage and cloudMotion. Call disposeTree on an exclusively owned subtree before removal. Restore fog separately. This is the environment subset. Navigation, motion and authored worlds retain their original owners.

See [executable examples](test.mjs). Host code retains all state and storage authority.
