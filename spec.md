# AI Ruin Reconstructor

## Current State
New project. No existing code beyond scaffolding.

## Requested Changes (Diff)

### Add
- Image upload page: user uploads a photo of an archaeological ruin
- Backend stores uploaded image in blob storage
- Backend calls an external AI image generation API (via HTTP outcalls) to produce a reconstructed version of the ruin
- Results page: shows the original ruin image side-by-side with the AI-reconstructed image
- Reconstruction history: list of past uploads and their results
- Loading/progress state while AI processing is in progress

### Modify
- N/A (new project)

### Remove
- N/A

## Implementation Plan

1. Select `blob-storage` and `http-outcalls` components
2. Generate Motoko backend with:
   - Upload endpoint: accepts image bytes + metadata (site name, description), stores in blob storage, returns record ID
   - Reconstruct endpoint: takes record ID, fetches image, calls external AI API via HTTP outcall, stores result image, returns result URL
   - List endpoint: returns paginated history of reconstruction jobs with status (pending, processing, complete, failed)
   - Get endpoint: returns a single reconstruction record with both original and result image URLs
3. Build React frontend with:
   - Hero landing section with upload CTA
   - Upload form: drag-and-drop image input, optional site name + notes fields, submit button
   - Processing view: animated progress indicator while backend processes
   - Result view: side-by-side comparison of original vs reconstructed image, download button
   - History page: grid of past reconstructions with thumbnails and status badges
