import Header from './components/Header.jsx';
import { About, Footer, Gallery, Hero, Quote, Services } from './components/Sections.jsx';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Services />
        <Gallery />
        <About />
        <Quote />
      </main>
      <Footer />
    </>
  );
}
