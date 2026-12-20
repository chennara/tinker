# Tinker

Tinker is a collection of independent interactive studies. **Rotated arrows** compares sixteen views of one rigid 3D arrow. **Ellipses in perspective** explores projected circles, their centers and axes. **Ellipses and cross-contours** explores cylindrical cross-contours, eye-level curvature and foreshortening.

## Run

```sh
npm install
npm run dev
```

Open the address printed by Vite. Routes: `/`, `/rotated-arrows`, `/ellipses-in-perspective`, `/ellipses-and-cross-contours`, `/about`.

## Verify

```sh
npm run check
```

## Deploy to GitHub Pages

In the repository's **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**. The workflow in `.github/workflows/deploy.yml` builds the app and publishes `dist` when `main` is pushed, or when run manually.

Branch publishing from `main` serves the source `index.html`, which points to unbuilt TypeScript. It can overwrite the compiled deployment and leave the site blank. The workflow checks the publishing source before deploying.

The production build uses the base path reported by GitHub Pages for its assets and router. It also copies `index.html` to `404.html` so direct study links can load the app.

## Documentation

The [documentation index](docs/README.md) links to the current project documents.

In Tinker, “projection” means perspective projection unless another method is named. See [Projection in Rotated arrows](docs/projection.md) for how that study applies the convention.

## License

Tinker's code, documentation and original study drawings use the MIT License. The Averia Serif Libre font is separately licensed under the SIL Open Font License. See [third-party notices](THIRD_PARTY_NOTICES.md).
