import { useState } from "react";
import lovesvg from "./assets/All You Need Is Love SVG Cut File.svg";
import lovesvg2 from "./assets/Love In The Air SVG Cut File.svg";

export default function Page() {
  const [noCount, setNoCount] = useState(0);
  const [yesPressed, setYesPressed] = useState(false);
  const yesButtonSize = noCount * 20 + 16;

  const handleNoClick = () => {
    setNoCount(noCount + 1);
  };

  const getNoButtonText = () => {
    
    const phrases = [
      "No? 🥺",
      "Are you sure, Rucha?",
      "Ms. Rucha, please reconsider 😌",
      "Baby… think again na 💕",
      "It’s your Shanu asking 😭",
      "Rucha babyyyy, don’t do this to me 🥹",
      "Shanu is getting sad now 😔",
      "Are you really saying no to your Shanu?",
      "Baby, this feels illegal 😤❤️",
      "Ms. Rucha… last chance before Shanu cries 😭",
      "Come on naaa, be sweet 💖",
      "Rucha, you KNOW the answer is yes 😏",
      "Shanu is officially heartbroken 💔",
      "Baby pleaseee, don’t be so strong 🥺",
      "Think of all the love, hugs, and chaos 🫶",
      "Are you sure you want to reject *this* Shanu?",
      "Teenage girl energy activated 🥹👉👈",
      "Rucha baby, my heart can’t take this 😭",
      "Okay wow… playing hard to get huh 😌",
      "Ms. Rucha… final final chance 🥹",
      "Shanu promises extra love if you say yes 💕",
      "Baby… say yes already 😭❤️",
      "Rucha… you’re breaking Shanu’s heart 💔",
      "This is emotional torture now 🥺",
      "Plssss baby, just one yes 😭",
      "Okay I give up… unless you say yes 🥹💖"
    ];
    

    return phrases[Math.min(noCount, phrases.length - 1)];
  };

  return (
    <div className="overflow-hidden flex flex-col items-center justify-center pt-4 h-screen -mt-16 selection:bg-rose-600 selection:text-white text-zinc-900">
      {yesPressed ? (
        <>
          <img src="https://media.tenor.com/gUiu1zyxfzYAAAAi/bear-kiss-bear-kisses.gif" />
          <div className="text-4xl md:text-6xl font-bold my-4">
            Ok Yayyyyy!!!
          </div>
        </>
      ) : (
        <>
          <img
            src={lovesvg}
            className="fixed animate-pulse top-10 md:left-24 left-6 md:w-40 w-28"
          />
          <img
            src={lovesvg2}
            className="fixed bottom-16 -z-10 animate-pulse md:right-24 right-10 md:w-40 w-32"
          />
          <img
            className="h-[230px] rounded-lg shadow-lg"
            src="https://gifdb.com/images/high/cute-love-bear-roses-ou7zho5oosxnpo6k.webp"
          />
          <h1 className="text-4xl md:text-6xl my-4 text-center">
          <h1>
  Rucha baby… 💕
  <br />
  Will you be your Shanu’s Valentine —
  today, tomorrow, and forever? 🫶
</h1>


          </h1>
          <div className="flex flex-wrap justify-center gap-2 items-center">
            <button
              className={`bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-lg mr-4`}
              style={{ fontSize: yesButtonSize }}
              onClick={() => setYesPressed(true)}
            >
              Yes
            </button>
            <button
              onClick={handleNoClick}
              className=" bg-rose-500 hover:bg-rose-600 rounded-lg text-white font-bold py-2 px-4"
            >
              {noCount === 0 ? "No" : getNoButtonText()}
            </button>
          </div>
        </>
      )}
      <Footer />
    </div>
  );
}

const Footer = () => {
  return (
    <a
      className="fixed bottom-2 right-2 backdrop-blur-md opacity-80 hover:opacity-95 border p-1 rounded border-rose-300"
      href="https://github.com/Xeven777/valentine"
      target="__blank"
    >
      Made with{" "}
      <span role="img" aria-label="heart">
        ❤️
      </span>
    </a>
  );
};
