import { useEffect, useState } from "react";

function useCurrencyInfo(currency) {
  const [currencyData, setCurrencyData] = useState({});

  useEffect(() => {
    if (!currency) return;

    fetch(
      `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`
    )
      .then((res) => res.json())
      .then((data) => {
        setCurrencyData(data[currency]);
      })
      .catch((err) => console.error(err));
  }, [currency]);

  return currencyData;
}

export default useCurrencyInfo;
