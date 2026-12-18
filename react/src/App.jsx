import { useState } from "react";
import "./App.css";
import { Quote, RefreshCcw } from "lucide-react";

function App() {
  const [randomQuote, setRandomQuote] = useState('');

  const getRandomQuote = async () => {
    try {
      const response = await fetch("https://www.positive-api.online/phrase");
      if (!response.ok) throw new Error(`Error: ${response.status}`);
      const data = await response.json();
      console.log(data.text);
      setRandomQuote(data.text)
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <main className="w-full h-full flex flex-col gap-2">
      <h1 className="m-0 text-center font-andika font-bold text-[2em]">
        Random Quote Generator
      </h1>
      <div className="w-full flex-1 flex justify-center items-center">
        <div className="w-full max-w-120 bg-[#0D1B2A] text-white p-3 border-[5px] border-solid border-[#778DA9] rounded-xl">
          <div className="w-full flex flex-col gap-4">
            <div className="flex gap-2">
              <Quote aria-hidden="true" />
              <blockquote className="flex-1 flex flex-col gap-2 font-italianno font-normal p-1">
                <p>
                  {randomQuote}
                </p>
                <footer>
                  - <span className="font-bold">Lorem, ipsum.</span>
                </footer>
              </blockquote>
            </div>
            <div className="w-full md:flex md:justify-end">
              <button
                type="button"
                className="w-full 
                bg-[#E0E1DD] 
                hover:bg-[#778DA9]
                text-[#1B263B] 
                hover:text-[#E0E1DD]
                transition-[background,transform]
                duration-300
                ease-in-out
                active:duration-100
                active:bg-[#415A77]
                font-bold 
                flex 
                justify-center 
                items-center 
                px-4 
                py-2 
                rounded-lg 
                gap-2 
                md:w-auto
                cursor-pointer"
                onClick={getRandomQuote}
              >
                <RefreshCcw aria-hidden="true" />
                <span>New quote</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default App;
