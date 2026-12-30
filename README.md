# Smile Pleese Orthodontic Care

Website for Dr. Smriti K, orthodontist and dentist in Godda, Jharkhand. Patients can see what the clinic treats, watch how braces and aligners work on a 3D model, and book on WhatsApp.

**[Open the live site](https://smilepleese-orthodontic-care.netlify.app/)** · **[Download the full video](presentation/smile-pleese-website-web.mp4?raw=true)** (1 min 23 s, 9 MB) · **[Read the PDF](presentation/smile-pleese-website.pdf)** (14 slides)

[![Moving preview of the home page, the 3D braces story and the before and after sliders](presentation/screenshots/preview.webp)](presentation/smile-pleese-website-web.mp4?raw=true)

## Screenshots

### Home

![Home page with the heading Your orthodontist in Godda, and your dentist too](presentation/screenshots/home.webp)

### 3D braces story

Scrolling moves the model from crooked teeth to brackets, coloured rings, straight teeth and clear trays. Visitors can pick a ring colour and turn the model by hand.

| Pick a ring colour | Clear aligners |
| --- | --- |
| ![3D teeth with red rings on the braces](presentation/screenshots/story-braces.webp) | ![3D teeth with a clear aligner tray](presentation/screenshots/story-aligner.webp) |

### Pages and sections

| Services | Braces |
| --- | --- |
| ![Services page](presentation/screenshots/services.webp) | ![Braces page with ring colours](presentation/screenshots/braces.webp) |
| **Clear aligners** | **Treatments** |
| ![Clear aligners page](presentation/screenshots/aligners.webp) | ![List of treatments with a photo for each](presentation/screenshots/treatments.webp) |
| **Before and after** | **Booking** |
| ![Two before and after sliders](presentation/screenshots/before-after.webp) | ![Booking form that writes a WhatsApp message](presentation/screenshots/booking.webp) |

The before and after pictures are simulated examples, not patients of the clinic.

### Hindi

The whole site switches between English and Hindi with one tap.

![Home page in Hindi](presentation/screenshots/hindi.webp)

### On the phone

![Three phone screens: home, 3D story and services](presentation/screenshots/phone.webp)

## Run it on your computer

You need [Node.js](https://nodejs.org/).

```sh
npm install
npm run build
```

Then open `site/index.html` in a browser.

## Where things are

| Path | What it holds |
| --- | --- |
| `src/pages.mjs` | Text and layout of all four pages |
| `src/hi.js` | Hindi text |
| `src/main.js`, `src/teeth.js` | Home page and the 3D teeth |
| `src/common.js`, `src/page.js` | Menu, language switch and the other pages |
| `site/` | The finished website. The HTML, `app.js` and `page.js` are made by the build, so edit them in `src/` |
| `site/style.css`, `site/img/`, `site/fonts/` | Styles, photos and fonts, edited directly |
| `presentation/` | Video, PDF and screenshots. `smile-pleese-website.mp4` is the full quality video, the `-web` copy is smaller |

Clinic address, timings and registration number go in `CLINIC` at the top of `src/pages.mjs`. Empty ones stay hidden on the site.

Netlify builds the site with the settings in `netlify.toml`. That file also keeps the preview out of search engines; remove its `headers` block when the site goes live.

## Built with

Plain HTML, CSS and JavaScript, [Three.js](https://threejs.org/) for the 3D teeth and [esbuild](https://esbuild.github.io/) for the build.

Photos of Dr. Smriti and the clinic belong to the clinic. Some treatment photos are stock pictures.
