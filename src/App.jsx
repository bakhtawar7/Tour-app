import { Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar";
import Footer from "./components/footer";
import Home from "./pages/home";
import About from "./pages/about";
import Tours from "./pages/tours";
import TourDetails from "./pages/tourdetails";
import Contact from "./pages/contact";
import tours from "./data/tours";
import testimonials from "./data/testimonials";

// app is the single place that owns the tours and testimonials data.
// everything below gets it handed down as a prop instead of importing
// the data file itself, so you can trace how the data travels:
// app -> page -> list component -> card component
function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home tours={tours} testimonials={testimonials} />} />
        <Route path="/about" element={<About />} />
        <Route path="/tours" element={<Tours tours={tours} />} />
        <Route path="/tours/:id" element={<TourDetails tours={tours} />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
