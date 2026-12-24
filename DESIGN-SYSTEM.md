# Design system Aurelle — Radiant Beauty

Aurelle Aesthetic Clinic memakai palet Radiant Beauty yang diselaraskan dengan foto hero. Token warna ada di `styles.css`.

## Warna utama

| Warna | Hex | Proporsi acuan | Pemakaian |
| --- | --- | --- | --- |
| Porcelain | `#FCFAFD` | 60% | Latar utama halaman |
| Sky Blue | `#A6CDE4` | 20% | Nuansa hero dan aksen panel dokter |
| Soft Lilac | `#DCD8FA` | 10% | Latar Skin Journey dan lapisan foto |
| Raspberry Rose | `#C91850` | 5% | CTA utama, aksen judul, dan fokus |
| Deep Plum | `#281D2D` | 5% | Judul, logo, dan teks utama |

## Warna pendukung

| Warna | Hex | Pemakaian |
| --- | --- | --- |
| Petal Pink | `#FBE5EE` | Aksen lembut dan latar ikon |
| Ocean Mist | `#E7F3FA` | Latar panel informasi dan latar cadangan foto |
| Rose Hover | `#A91140` | Hover CTA utama |
| Muted Plum | `#706773` | Deskripsi dan teks sekunder |
| Soft Border | `#E8E2EB` | Bingkai kartu, pemisah, dan input |
| Putih | `#FFFFFF` | Permukaan kartu dan teks di bidang gelap |

Proporsi menjadi panduan komposisi. Foto membawa nuansa utama pada hero. Permukaan kartu tetap terang dan Raspberry Rose mengarahkan perhatian ke tindakan utama.

## Tipografi dan tata letak

- Bodoni Moda 500 untuk hero dan judul section. Italic dipakai pada penekanan tertentu. Manrope untuk UI dan teks. Font tersedia lokal di `assets/fonts/` dengan lisensi SIL Open Font License. [Bodoni Moda](https://fonts.google.com/specimen/Bodoni+Moda) · [Manrope](https://fonts.google.com/specimen/Manrope)
- Hero menempatkan potret di kanan pada desktop dan di bawah teks pada ponsel. Foto memakai framing utuh yang membaur ke Sky Blue. Judul miring memakai Raspberry Rose. Panel tanggal dan waktu bertumpu di perbatasan hero dan konten.
- Tiga kartu kebutuhan kulit memakai foto penuh dengan judul dan panah di atas gradasi. Kulit sensitif tersedia lewat tombol di pengantar. Semua rincian tetap bisa dibuka.
- Skin Journey memakai bidang Soft Lilac dengan foto yang menempel ke kiri di desktop. Tiga langkah konsultasi ditampilkan berjajar.
- Kartu treatment menempatkan foto, judul, deskripsi, dan panah detail di sebelah pengantar. Di ponsel, foto berada di samping teks.
- Panel dokter memakai gradasi Ocean Mist. Banner konsultasi memakai foto anggrek Raspberry Rose. Formulir menjalankan simulasi di halaman.

## Skala tipografi desktop

| Elemen | Font | Ukuran | Bobot |
| --- | --- | --- | --- |
| Hero | Bodoni Moda | 80–112 px | 500 |
| Judul section | Bodoni Moda | 44–56 px | 500 |
| Subjudul | Manrope | 24 px | 600 |
| Judul kartu | Manrope | 18–22 px | 700 |
| Isi | Manrope | 15–16 px | 400 |
| Navigasi | Manrope | 14 px | 600 |
| Tombol | Manrope | 14 px | 700 |
| Label foto | Manrope | 12 px | 500 |

## Foto

Label “Foto ilustrasi” ditampilkan pada setiap foto yang tampil di halaman. Hero aktif memakai foto lampiran pengguna yang disimpan sebagai `assets/natural/hero-upload.webp`. Ilustrasi editorial lain dan latar anggrek dibuat dengan ImageGen bawaan dan disimpan sebagai WebP di `assets/natural/`.

<details>
<summary>Prompt lengkap ImageGen</summary>

#### raspberry-orchids.webp

Photorealistic-natural macro botanical photography for an ultra-wide horizontal 3:1 website background strip, edge to edge. Deep raspberry rose (#C91850) velvet pink gradient of out-of-focus petals throughout. Deep plum and cool soft lilac orchid petals at far left corner, huge rich raspberry orchid petal with a few tiny believable water droplets at far right edge. The central left 70 percent is quiet deep raspberry/plum with very soft defocus and nearly uniform exposure for clear white type. Soft naturally angled window light, grounded editorial still life with slight grain, plum shadows and realistic silky petal textures. Elegant Indonesian contemporary beauty direction. No text, no lettering, no logo, no layout or graphics, single landscape photo.

#### hero-blue.webp (versi sebelumnya)

Use case photorealistic-natural. Create one full bleed ultra-wide horizontal 2.4:1 image for an independent Indonesian skincare editorial website hero. It is a restrained real editorial photo with authentic human texture and atmospheric depth. Right side only: an adult Javanese Indonesian woman with genuine skin pores, faint freckles, imperfect hair, relaxed expression, viewed in a loose shoulder-up 3/4 portrait. She wears a pale lilac cotton blouse with a softly draped shoulder, head naturally looking back just toward the camera, face centered horizontally around 72 percent of the entire canvas and eyes approximately 34 percent from top, generous clear headroom. Camera like 65mm portrait photography with soft daylight. Adult with natural face features, subtle makeup at most, matte skin with a bit of realistic light, no excessive sheen, no digital smoothing or glamour retouch. Composition: reserve the entire left 43 percent as quiet shaded medium-deep steel blue negative space for bright website typography, keep the face firmly on the right. Pale ice blue daylit wall in far right with readable diagonal window shadows. Very soft out of focus dark magenta orchid petals at the extreme bottom left edge only. Feminine, atmospheric, fresh, softly cinematic. Actual natural editorial photography look, not studio CGI. Image only, no font, no words, no layout, no logo.

#### hero.webp (versi sebelumnya)

Photorealistic natural editorial photography for a contemporary Indonesian skin clinic. Realistic off-camera window light, gentle shadow detail, honest skin texture with pores and individual hair, muted colors, faint analog grain, credible everyday styling. No cosmetics-ad retouch, plastic gloss, CGI look, prominent equipment controls, letters, or watermarks. Single image. Wide landscape 3:2 photo for the large website feature. A fictional adult Indonesian woman with a genuine understated laugh, looking slightly off camera, subtle laugh lines, dark loosely tied hair with flyaways, simple pale ecru cotton blouse with sleeves. Chest-up. Her face is around 64% from left and 40% from top with some clear headroom, natural shoulder posture. Pale ice blue interior with out-of-focus wall and side window. A light warm patch of afternoon light, soft neutral skin tones. Captured like a candid frame from a human-interest lifestyle magazine.

#### jerawat.webp

Photorealistic natural editorial photography for a contemporary Indonesian skin clinic. Realistic off-camera window light, gentle shadow detail, honest skin texture with pores and individual hair, muted colors, faint analog grain, credible everyday styling. No cosmetics-ad retouch, plastic gloss, CGI look, prominent equipment controls, letters, or watermarks. Single image. Landscape 3:2 close portrait. Different fictional adult Indonesian woman with a few small ordinary acne blemishes confined to one cheek and a bit of natural texture, face in three-quarter view, looking thoughtfully past camera. Keep one full eye in frame. Hair casually pulled back, muted pink-gray wall, diffused side window daylight. No hand, no dramatic acne, no before-and-after composition.

#### pigmentasi.webp

Photorealistic natural editorial photography for a contemporary Indonesian skin clinic. Realistic off-camera window light, gentle shadow detail, honest skin texture with pores and individual hair, muted colors, faint analog grain, credible everyday styling. No cosmetics-ad retouch, plastic gloss, CGI look, prominent equipment controls, letters, or watermarks. Single image. Landscape 3:2 close editorial portrait of a fictional adult Indonesian woman with a few irregular softly defined brown marks and freckles across the upper cheek and nose. Her upper cheek and one eye are clearly visible, she is looking downward to her left, natural tan skin, softly blurred warm ivory wall, gentle daylight. Credible subtle pigmentation, beauty observations photo without a macro effect.

#### rejuvenasi.webp

Photorealistic natural editorial photography for a contemporary Indonesian skin clinic. Realistic off-camera window light, gentle shadow detail, honest skin texture with pores and individual hair, muted colors, faint analog grain, credible everyday styling. No cosmetics-ad retouch, plastic gloss, CGI look, prominent equipment controls, letters, or watermarks. Single image. Landscape 3:2 upper-shoulder editorial portrait. Fictional Indonesian woman around 37 with a relaxed gentle smile and softly lit natural complexion, a small fine line at the outer eye visible, dark flyaway hairs, looking toward the window. Desaturated pastel powder blue wall, simple cream cotton top. Quiet confidence, authentic approachable lifestyle photo with room around the face.

#### sensitif.webp

Photorealistic natural editorial photography for a contemporary Indonesian skin clinic. Realistic off-camera window light, gentle shadow detail, honest skin texture with pores and individual hair, muted colors, faint analog grain, credible everyday styling. No cosmetics-ad retouch, plastic gloss, CGI look, prominent equipment controls, letters, or watermarks. Single image. Landscape 3:2 tight three-quarter portrait of a fictional adult Indonesian woman with a little natural uneven pink flush on the cheeks, eyes directed down and away, one eyebrow and full cheek visible. Plain muted dusty rose and cream setting, diffused window light, bare skin, delicate visible texture, no hands, no rash or dramatic makeup.

#### skin-journey.webp

Photorealistic natural editorial photography for a contemporary Indonesian skin clinic. Realistic off-camera window light, gentle shadow detail, honest skin texture with pores and individual hair, muted colors, faint analog grain, credible everyday styling. No cosmetics-ad retouch, plastic gloss, CGI look, prominent equipment controls, letters, or watermarks. Single image. Wide landscape 3:2 documentary photo, medium two shot. A fictional adult Indonesian clinician in a white coat and a fictional adult Indonesian patient in a pale lavender top sit side by side facing slightly inward, both people looking at a tablet with its screen facing them and away from the camera, clinician listening. Small contemporary Jakarta aesthetic clinic, warm gray wall with out-of-focus pale flowers, daylight, casual conversation caught mid-moment. Keep both heads inside the middle 80 percent of image, plenty of headroom. Naturally arranged hands, open unposed body language, calm environment, no readable screen.

#### facial.webp

Photorealistic natural editorial photography for a contemporary Indonesian skin clinic. Realistic off-camera window light, gentle shadow detail, honest skin texture with pores and individual hair, muted colors, faint analog grain, credible everyday styling. No cosmetics-ad retouch, plastic gloss, CGI look, prominent equipment controls, letters, or watermarks. Single image. Landscape 3:2 close documentary picture of an adult Indonesian woman resting with eyes gently closed on aesthetic clinic couch, a clinician's gloved hand softly applies a small amount of plain cream to her cheek using a broad clean soft brush. Realistic facial proportions and only one visible hand. Keep the patient's face at 65% of the frame, warm ivory towel and muted lilac examination room, everyday instead of staged atmosphere.

#### laser.webp

Photorealistic natural editorial photography for a contemporary Indonesian skin clinic. Realistic off-camera window light, gentle shadow detail, honest skin texture with pores and individual hair, muted colors, faint analog grain, credible everyday styling. No cosmetics-ad retouch, plastic gloss, CGI look, prominent equipment controls, letters, or watermarks. Single image. Landscape 3:2 documentary photo in a modern Indonesian clinic. A fictional adult Indonesian patient reclines with eyes fully covered by neat opaque medical protective goggles. At edge of frame a gloved clinician holds a plain inactive handheld light-treatment applicator near the cheek. Patient's face at 64 percent from left, actual device proportions, white and mist lilac clinic colors. No beam, no light streak, no user interface, no legible text. Focus on patient as a human editorial image.

#### aesthetic.webp

Photorealistic natural editorial photography for a contemporary Indonesian skin clinic. Realistic off-camera window light, gentle shadow detail, honest skin texture with pores and individual hair, muted colors, faint analog grain, credible everyday styling. No cosmetics-ad retouch, plastic gloss, CGI look, prominent equipment controls, letters, or watermarks. Single image. Landscape 3:2 documentary lifestyle photo for an aesthetic care card. A fictional adult Indonesian patient sits upright on the right, three-quarter profile, listens to a fictional clinician just inside frame on the left, holding a plain hand mirror near their lap so no face reflection appears. Soft daylight, modest contemporary white and lavender treatment room, candid mid-conversation. Show the patient's head and shoulders clearly in the right two-thirds. No needle or procedure.

#### dokter.webp

Photorealistic natural editorial photography for a contemporary Indonesian skin clinic. Realistic off-camera window light, gentle shadow detail, honest skin texture with pores and individual hair, muted colors, faint analog grain, credible everyday styling. No cosmetics-ad retouch, plastic gloss, CGI look, prominent equipment controls, letters, or watermarks. Single image. Landscape 3:2 lifestyle profile photograph of a single fictional Indonesian woman clinician around 37, white professional coat over a muted lavender cotton top. Relaxed warm small smile toward someone near the camera, normal flyaway hair and fine lines, discreet natural jewelry, warm natural brown skin. Framed waist-up with entire head visible and generous headroom; face upper third horizontally around 49%. A sunlit credible Jakarta clinic interior behind her, faint bouquet blurred, neutral ivory walls. Eye-level photo, not a studio headshot, quiet confidence, warm editorial color.

</details>

## Gerak

- Foto hero terbuka sekali lewat masking elips ketika halaman dibuka dari atas. Judul, teks, dan tombol langsung terlihat.
- Sorotan tipis mengikuti penunjuk pada kartu kebutuhan kulit untuk perangkat yang punya hover. Sentuhan dan keyboard memakai kontrol detail yang sama.
- Garis Raspberry Rose pada Skin Journey mengikuti posisi scroll. Ikon menandai tahap yang sudah dilewati oleh garis. Seluruh isi langkah selalu terlihat.
- Preferensi Reduce Motion menampilkan foto dan garis dalam keadaan statis serta mematikan efek sorotan.
