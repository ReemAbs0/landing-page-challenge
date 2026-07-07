import Header from './components/Header'
import Hero from './components/Hero'
import BrowseRange from './components/BrowseRange'
import Products from './components/Products'
import RoomInspiration from './components/RoomInspiration'
import InstagramGallery from './components/InstagramGallery'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <BrowseRange />
        <Products />
        <RoomInspiration />
        <InstagramGallery />
      </main>
      <Footer />
    </>
  )
}

export default App
