import About from "@/components/About/About"
import Header from "@/components/Header/Header"
import Home from "@/components/Home/Home"

function page() {
  return (
    <>
      <Header />

      <main>
        <Home />

        <About />
      </main>
    </>
  )
}

export default page
