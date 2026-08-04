# Fiper Alpha cinematic asset specification

The Phase B hero currently uses the `procedural` `HeroRenderer` mode. This contract defines the assets required to switch the same renderer to `frame-sequence` mode without changing semantic hero content.

## Desktop hero sequence

- 144 frames, numbered `frame-0001.webp` through `frame-0144.webp`
- 1600 × 1000 pixels
- WebP, quality tuned to an average of 55–75 KB per frame
- 8–11 MB maximum total sequence weight
- Poster frame at 1600 × 1000, maximum 180 KB
- Transparent or near-black safe areas on both horizontal sides for English and Arabic DOM copy

The sequence must depict one original Fiper Alpha intelligence core moving through four continuous states:

1. Unstructured news, macro, price, and sentiment inputs
2. Information organizing around the active intelligence core
3. Connections resolving toward affected markets
4. Calm directional context with confidence and risk structure

Do not bake headlines, UI labels, provider logos, or essential information into frames. Those remain localized DOM content.

## Mobile fallback

- Four art-directed WebP stills at 768 × 1024
- Maximum 120 KB per still
- Central subject kept within the middle 56% of the image
- No scroll-scrub requirement below 768 pixels

## Loading contract

- Load the poster and first ten frames first.
- Load remaining frames in background batches.
- Paint only when the selected frame changes.
- Use cover-fit drawing with device-pixel-ratio capped at 1.5.
- Keep a bounded decoded-frame cache when the implementation moves to `ImageBitmap`.
- Reduced-motion mode never downloads the sequence.

