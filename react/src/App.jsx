import './App.css'
import { Quote, RefreshCcw } from 'lucide-react'

function App() {

  return (
    <>
      <main className='w-full h-full flex flex-col gap-2'>
        <h1 className="m-0 text-center font-bold">Random Quote Generator</h1>
        <div className="w-full grow flex justify-center items-center">
          <div className="w-full max-w-[480px] bg-[#0D1B2A] text-white p-3 border-[5px] border-solid border-[#778DA9] rounded-xl">
            <div className="w-full flex flex-col gap-4">
              <div className="flex gap-2">
                <Quote aria-hidden="true"/>
                <blockquote className="flex-1 flex flex-col gap-2 p-2 font-normal">
                  <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Officiis, consequuntur?</p>
                  <footer>
                    - <span className="font-bold">Lorem, ipsum.</span>
                  </footer>
                </blockquote>
              </div>
              <div className="w-full md:flex md:justify-end">
                <button type="button" className="w-full bg-[#E0E1DD] text-[#1B263B] font-bold flex justify-center items-center px-2 py-4 rounded-lg gap-2 md:w-auto">
                  <RefreshCcw aria-hidden="true"/>
                  <span>New quote</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}

export default App
