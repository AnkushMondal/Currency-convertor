# Currency Converter

A modern, real-time currency conversion application built with React and Vite. Convert between different currencies instantly with live exchange rates.

## Features

- **Real-time Currency Conversion**: Convert between multiple currencies with live exchange rates
- **Swap Currencies**: Instantly swap source and destination currencies
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Modern UI**: Built with Tailwind CSS for a clean, professional interface
- **Fast Performance**: Built with Vite for fast development and production builds
- **API Integration**: Uses the free Fawaz Ahmed currency API for accurate, up-to-date exchange rates

## Tech Stack

- **React 19**: Modern React with latest features
- **Vite**: Next-generation frontend build tool
- **Tailwind CSS 4**: Utility-first CSS framework
- **JavaScript (ES Modules)**: Modern JavaScript standards

## Project Structure

```
src/
├── components/
│   └── InputBox.jsx       # Reusable currency input component
├── hooks/
│   └── currencyInfo.js    # Custom hook for fetching currency data
├── App.jsx                # Main application component
├── App.css                # Application styles
├── main.jsx               # React entry point
└── index.css              # Global styles
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd CurrencyConveter
```

2. Install dependencies:
```bash
npm install
```

### Development

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build

Build for production:
```bash
npm run build
```

### Preview

Preview the production build:
```bash
npm run preview
```

### Linting

Check code quality:
```bash
npm run lint
```

## How It Works

1. **Select Source Currency**: Choose the currency you want to convert from
2. **Enter Amount**: Input the amount to convert
3. **Select Target Currency**: Choose the currency you want to convert to
4. **View Result**: See the converted amount in real-time
5. **Swap Currencies**: Click the swap button to reverse the conversion

The application automatically fetches exchange rates from the Fawaz Ahmed currency API and updates the conversion instantly whenever you change the amount or currencies.

## API Reference

This project uses the free currency API provided by [Fawaz Ahmed](https://github.com/fawazahmed0/currency-api):
- Base URL: `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/`
- Endpoint: `/{currency}.json`

## Contributing

Contributions are welcome! Please feel free to submit pull requests or open issues for bugs and feature requests.

## License

This project is open source and available under the MIT License.

## Author

Ankush Mondal

## Acknowledgments

- [Fawaz Ahmed](https://github.com/fawazahmed0/currency-api) for the free currency API
- [React](https://react.dev) team
- [Vite](https://vitejs.dev) community
- [Tailwind CSS](https://tailwindcss.com) team
