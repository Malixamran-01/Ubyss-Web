---
title: "Work with images and video"
summary: "Edit media without a model or a cost"
group: "Build workflows"
order: 311
look: sunrise
words: "image resize crop caption video ffmpeg thumbnail audio trim join slideshow generate"
---

Make media with a model step, then finish it with exact edits that cost nothing.

## Make an image, video or sound

In a **Model step**, set **Makes** to image, video or sound and choose a role whose model can do it. You can set the shape, quality, length or voice. An image step that follows another one works from its picture.

## Edit images

An **Image** step starts from a file or from a blank card. Add edits in order.

| Edit | What it does |
| --- | --- |
| Resize | Fills and crops, fits with bars, fits inside or stretches |
| Crop | Cuts out a rectangle |
| Rotate, flip | Turns or mirrors |
| Put an image on top | Adds a logo or badge, with size, corner and opacity |
| Write text | Adds a title or caption, with a box behind it if you like |
| Blur, sharpen or grey | Changes the look |
| Save as | PNG, JPEG, WebP or AVIF |

Ready-made setups include *Square post*, *Story*, *Link card*, *Thumbnail* and *Watermark*. One step can treat up to 50 images the same way. The longest side can be 8,000 pixels.

## Edit video and sound

A **Video and sound** step does one job. Add several in a row for more.

| Job | What it does |
| --- | --- |
| Frame | Takes one or more still images from a video |
| Trim | Keeps the part between two times |
| Join | Puts files together in order |
| Slideshow | Makes a video from images, with one sound if you add it |
| Caption | Writes text on the video |
| Convert | Changes the format, size or frame rate, or takes out the sound |

It makes MP4, WebM, GIF, MP3, M4A, WAV and OGG. Files going in can total 200 MB, and each file it makes can be 50 MB. A long job stops after 10 minutes unless you allow more, up to 30.

The Docker setup includes what this needs. With Node alone, install [ffmpeg](https://ffmpeg.org/download.html) on the server.

## Pass files on

- To another step in Ubyss, use `{{steps.post.files}}`
- To a service outside, use `{{steps.post.links}}`. These are public links that last 7 days, and the workspace must [allow them](/docs/files-and-library#share-a-file-with-someone-outside)
