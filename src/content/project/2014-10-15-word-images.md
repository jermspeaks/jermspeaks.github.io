---
title: Word to Image App
permalink: /projects/word-images
description: Given a word, display images of that word and related words.
  Part of my code challenge for Reverb.
createdDate: "2014-10-15T00:00:00.000Z"
status: inactive
pubDate: "2014-10-15T00:00:00.000Z"
coverImage: ../../images/word-image.webp
imageAlt: Word to image app screenshot
stack: ["Node.js", "Express", "EJS", "Flickr API"]
---

When you search for a word, it displays the images for that word and related words. The application is supposed to show related images, so that will be on the next revision.

[Github Project Page](https://github.com/jermspeaks/word-images)

![Word to image app screenshot](../../images/word-image.webp)

### Technologies:

- AngularJS
- NodeJS
- ExpressJS
- Bootstrap

### Libraries:

- [X2JS](https://code.google.com/p/x2js/) - Flickr API outputs XML, and AngularJS is very JSON-centric, so I decided to convert the XML to JSON using this library. The XML data has proper headers, so no customization was needed.

### Data:

- Wordnik API
- Flickr API
