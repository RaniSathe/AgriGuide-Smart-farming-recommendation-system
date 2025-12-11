# AgriGuide - Smart Farming Recommendations System

An intelligent crop recommendation system that helps farmers make data-driven decisions using soil analysis, weather data, and machine learning.

## Features

- **Soil Analysis**: Input soil properties (pH, Nitrogen, Phosphorus, Potassium) for intelligent analysis
- **Crop Recommendations**: Get top 5 crop suggestions with confidence scores based on your soil and weather conditions
- **Season-Aware**: Recommendations tailored for Kharif, Rabi, and Zaid seasons
- **Government Schemes**: Browse and search 10+ agricultural schemes with eligibility details
- **Analysis History**: Track all your past soil analyses and recommendations

## Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS
- **UI Components**: shadcn/ui, Radix UI
- **Routing**: React Router v6
- **State Management**: TanStack Query
- **Build Tool**: Vite
- **Charts**: Recharts

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or bun

### Installation

```bash
# Clone the repository
git clone <YOUR_GIT_URL>

# Navigate to project directory
cd agriguide

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

## Project Structure

```
src/
├── components/
│   ├── layout/       # Navbar, Footer, Layout
│   └── ui/           # Reusable UI components
├── pages/
│   ├── Index.tsx     # Landing page
│   ├── AnalyzePage.tsx    # Multi-step analysis form
│   ├── ResultsPage.tsx    # Crop recommendations
│   ├── SchemesPage.tsx    # Government schemes
│   └── HistoryPage.tsx    # Past analyses
├── hooks/            # Custom React hooks
└── lib/              # Utility functions
```

## Usage

1. **Start Analysis**: Click "Start Soil Analysis" on the homepage
2. **Enter Farm Details**: Provide location and farm size
3. **Upload Soil Image** (Optional): Add a photo of your soil
4. **Input Soil Properties**: Enter pH, NPK values, and select season
5. **Get Recommendations**: View personalized crop suggestions with confidence scores

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.
