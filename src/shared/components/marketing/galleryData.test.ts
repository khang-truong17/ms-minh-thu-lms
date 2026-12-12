import assert from "node:assert/strict";
import test from "node:test";
import { GALLERY_PHOTOS, GALLERY_WISHLIST, getPublishablePhotos, isPhotoPublishable, youtubeEmbedUrl, type GalleryPhoto } from "./galleryData.ts";

const base: GalleryPhoto = {
  id: "p1",
  category: "class",
  caption: "Giờ học",
  image: { src: "/p1.jpg", width: 800, height: 600, alt: "Các bạn nhỏ giơ tay trả lời" },
  facesVisible: true,
  consent: { guardian: true, child: true },
};

test("gallery photos need guardian consent, child consent for visible faces, and alt text", () => {
  assert.equal(isPhotoPublishable(base), true);
  assert.equal(isPhotoPublishable({ ...base, consent: { guardian: false, child: true } }), false);
  assert.equal(isPhotoPublishable({ ...base, consent: { guardian: true, child: false } }), false);
  assert.equal(isPhotoPublishable({ ...base, facesVisible: false, consent: { guardian: true, child: false } }), true);
  assert.equal(isPhotoPublishable({ ...base, image: { ...base.image, alt: " " } }), false);
  assert.deepEqual(getPublishablePhotos([base, { ...base, id: "p2", consent: { guardian: false, child: true } }]).map((p) => p.id), ["p1"]);
});

test("videos: youtube ids are validated; mp4 needs a poster image like any photo", () => {
  assert.equal(isPhotoPublishable({ ...base, video: { kind: "youtube", id: "dQw4w9WgXcQ" } }), true);
  assert.equal(isPhotoPublishable({ ...base, video: { kind: "youtube", id: "https://youtu.be/x" } }), false);
  assert.equal(isPhotoPublishable({ ...base, video: { kind: "mp4", src: "/v.mp4" } }), true);
  assert.equal(youtubeEmbedUrl("dQw4w9WgXcQ"), "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?rel=0");
});

test("shipped photos all pass the consent gate; ids are unique", () => {
  assert.equal(getPublishablePhotos(GALLERY_PHOTOS).length, GALLERY_PHOTOS.length);
  assert.equal(new Set(GALLERY_PHOTOS.map((p) => p.id)).size, GALLERY_PHOTOS.length);
  assert.equal(new Set(GALLERY_WISHLIST.map((w) => w.id)).size, GALLERY_WISHLIST.length);
});
