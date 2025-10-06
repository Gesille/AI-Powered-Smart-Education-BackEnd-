import Encryption from '@/components/PageOfQuize/components/main/Encryption'
import Hero from '@/components/PageOfQuize/components/main/Hero'
import Navbar from '@/components/PageOfQuize/components/main/Navbar'
import Projects from '@/components/PageOfQuize/components/main/Projects'
import Skills from '@/components/PageOfQuize/components/main/Skills'
// import StarsCanvas from '@/components/PageOfQuize/components/main/StarBackground'
import React from 'react'
// import "../components/PageOfQuize/app/styles/global.css"
import Footer from '@/components/PageOfQuize/components/main/Footer'
import { ContextProvider } from '@/components/PageOfQuize/ContextApi'



const page_of_quize = () => {
  return (
    <div>
      <ContextProvider>
      <main className="h-full w-full bg-black">
            <div className="flex flex-col gap-20">
               {/* <StarsCanvas /> */}
                      <Navbar />
              <Hero />
              <Skills />
              <Encryption />
              <Projects />
              <div className='bg-slate-700'>
              <Footer />

              </div>
            </div>
          </main>
          </ContextProvider>
    </div>
  )
}

export default page_of_quize
