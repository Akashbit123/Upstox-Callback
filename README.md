# AstraFi Upstox Redirect Site

This is a static Netlify-ready redirect handler for Upstox OAuth.

## Deploy

1. Upload or deploy this folder to Netlify.
2. Use this as your Upstox Redirect URL:

```text
https://YOUR-NETLIFY-SITE.netlify.app/upstox-callback/
```

3. Put the exact same HTTPS URL in `AstraFiPrototype/Config/APIConfig.swift`:

```swift
static let redirectURI = "https://YOUR-NETLIFY-SITE.netlify.app/upstox-callback/"
```

## What It Does

Upstox redirects here with:

```text
?code=...
```

This page redirects back into the iOS app with:

```text
astrafi://upstox-callback?code=...
```

The iOS app then exchanges the code for an access token.
