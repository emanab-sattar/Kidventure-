# Google MediaPipe (saved here so the site does not depend on another website)

Used by `people-cover.js` to cover people in photos **on the device**, before any photo is shown or sent.

| File | What it is | Licence |
|---|---|---|
| `vision_bundle.mjs`, `wasm/vision_wasm_internal.js`, `wasm/vision_wasm_internal.wasm` | MediaPipe Tasks Vision 1.5.0, from npm (`@mediapipe/tasks-vision`) | Apache 2.0 (see `LICENSE` and `NOTICE`) |
| `models/deeplab_v3.tflite` | DeepLab v3 image segmenter (finds person pixels) | Apache 2.0 (Google model card) |
| `models/efficientdet_lite0.tflite` | EfficientDet-Lite0 object detector, int8 (finds whole people) | Apache 2.0 (Google model card) |
| `models/blaze_face_short_range.tflite` | BlazeFace short-range face detector | Apache 2.0 (Google model card) |

The models were downloaded from Google's official MediaPipe model storage (`storage.googleapis.com/mediapipe-models/`).
MediaPipe privacy notice: https://goo.gle/mediapipe-privacy (the models run in the browser; no photo is sent to Google to do this).
