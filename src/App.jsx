import { useEffect, useState } from "react";
import "./App.css";
import InputBox from "./components/InputBox";
import useCurrencyInfo from "./hooks/currencyInfo";

function App() {
  const [amount, setAmount] = useState(0);
  const [from, setFrom] = useState("usd");
  const [to, setTo] = useState("inr");
  const [convertedAmount, setConvertedAmount] = useState(0);

  // fetch currency data
  const currencyData = useCurrencyInfo(from);
  const options = Object.keys(currencyData || {});

  // auto convert when dependencies change
  useEffect(() => {
    if (!currencyData || !currencyData[to]) return;

    const result = amount * currencyData[to];
    setConvertedAmount(Number(result.toFixed(2)));
  }, [amount, from, to, currencyData]);

  // swap currencies
  const swapCurrency = () => {
    setFrom(to);
    setTo(from);
    setAmount(convertedAmount);
  };

  return (
    <div className="md:container md:mx-auto md:w-[45%] h-screen flex justify-center items-center bg-cover bg-no-repeat">
      <div className="w-full max-w-md border border-gray-200 rounded-lg p-5 backdrop-blur-sm bg-white/30">
        <form
          onSubmit={(e) => e.preventDefault()}
        >
          {/* FROM */}
          <InputBox
            label="From"
            amount={amount}
            currencyOptions={options}
            selectedCurrency={from}
            onAmountChange={setAmount}
            onCurrencyChange={setFrom}
          />

          {/* SWAP */}
          <div className="relative w-full h-0.5 my-4">
            <button
              type="button"
              onClick={swapCurrency}
              className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-md bg-blue-600 hover:bg-blue-900 text-white px-3 py-1"
            >
              Swap
            </button>
          </div>

          {/* TO */}
          <InputBox
            label="To"
            amount={convertedAmount}
            currencyOptions={options}
            selectedCurrency={to}
            onCurrencyChange={setTo}
            ammountDisabled
          />

          {/* RATE INFO */}
          {currencyData[to] && (
            <p className="text-center text-sm mt-2">
              1 {from.toUpperCase()} = {currencyData[to]} {to.toUpperCase()}
            </p>
          )}

          {/* SUBMIT BUTTON */}
          <button
            disabled={!amount}
            className="w-full mt-4 bg-blue-600 disabled:bg-gray-400 text-white px-4 py-3 rounded-lg hover:bg-blue-900"
          >
            Convert {from.toUpperCase()} to {to.toUpperCase()}
          </button>
        </form>
      </div>
    </div>
  );
}

export default App;

