import { useId } from "react";

function InputBox({
  label,
  amount,
  onAmountChange,
  onCurrencyChange,
  currencyOptions = [],
  selectedCurrency = "usd",
  ammountDisabled = false,
  currencyDisabled = false,
  className = "",
}) {
  const inputId = useId();

  return (
    <div className={`border-2 p-3 rounded-lg text-sm flex bg-amber-50 ${className}`}>
      {/* AMOUNT */}
      <div className="w-1/2">
        <label htmlFor={inputId} className="mb-2 inline-block">
          {label}
        </label>
        <input
          id={inputId}
          className="outline-none w-full py-1.5 border-b border-gray-950 "
          type="number"
          placeholder="Amount"
          disabled={ammountDisabled}
          value={amount}
          onChange={(e) => onAmountChange?.(Number(e.target.value))}
        />
      </div>

      {/* CURRENCY */}
      <div className="w-1/2 flex flex-wrap justify-end text-right">
        <p className="text-black/40 mb-2 w-full">Currency Type</p>
        <select
          className="rounded-lg px-2 py-1 bg-gray-100 cursor-pointer outline-none"
          value={selectedCurrency}
          onChange={(e) => onCurrencyChange?.(e.target.value)}
          disabled={currencyDisabled}
        >
          {currencyOptions.map((currency) => (
            <option key={currency} value={currency}>
              {currency.toUpperCase()}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default InputBox;

