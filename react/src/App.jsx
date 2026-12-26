import { useEffect, useState } from "react";
import "./App.css";
import "./css/skeletonLoader.css";
import { Quote, RefreshCcw } from "lucide-react";

const getQuoteData = async () => {
  const [authors, quote] = await Promise.all([
    getJson("https://www.positive-api.online/authors"),
    getJson("https://www.positive-api.online/phrase"),
  ]);
  const author = authors.find((author) => author.id === quote.author_id);
  return {
    text: quote.text,
    author: author?.name || "Unknown",
  };
};

const getJson = async (url) => {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Error HTTP: ${response.status} in ${url}`);
  return response.json();
};

function App() {
  const [quoteData, setQuoteData] = useState({
    text: "",
    author: "",
  });
  const [loading, setLoading] = useState(true);

  const handleQuoteData = async () => {
    setLoading(true);
    try {
      const data = await getQuoteData();
      setQuoteData(data);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let ignore = false;

    const fetchQuote = async () => {
      try {
        const data = await getQuoteData();

        if (!ignore) {
          setQuoteData(data);
        }
      } catch (error) {
        console.error("Error:", error);
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    fetchQuote();

    return () => {
      ignore = true;
    };
  }, []);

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
                <p className={loading ? "skeleton skeleton-quote" : ""}>
                  {quoteData.text}
                </p>
                <footer className={loading ? "skeleton skeleton-author" : ""}>
                  - <span className="font-bold">{quoteData.author}</span>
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
                onClick={handleQuoteData}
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
