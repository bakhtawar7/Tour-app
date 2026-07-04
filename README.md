# trippy

a small multipage tour and travel website built with react, react-router and
plain css. no ui framework, no tailwind, just component-level css files like
you'd write while learning react.

## pages

- `/` - home, hero + search bar, featured trips, why us, testimonials
- `/about` - company story, stats, team
- `/tours` - full trip list with sort + price filter
- `/tours/:id` - single trip page with gallery, itinerary and a booking widget
- `/contact` - contact form and details

## running it locally

```bash
npm i
npm run dev
```

then open the local url vite prints in the terminal, usually
`http://localhost:5173`.

## project structure

```
src/
  components/   navbar, footer, tour card, page banner, testimonials
  pages/        one file + one css file per route
  data/         tours.js and testimonials.js, plain arrays used as fake data
```

all photos are pulled from unsplash urls, swap them for your own images
by editing `src/data/tours.js`.
