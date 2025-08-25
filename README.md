# 🚀 Portfolio Dashboard - Full Stack Case Study

A dynamic, real-time portfolio dashboard built with **React.js**, **TypeScript**, **Tailwind CSS**, and **Node.js** that fetches live stock data from financial APIs including Yahoo Finance and Google Finance equivalents.

## 🎯 Project Overview

This project demonstrates a **full-stack web application** that provides real-time insights into investment portfolio performance. It addresses the challenge of building a dynamic dashboard that retrieves live stock data from external financial APIs while maintaining excellent user experience and performance.

### ✨ Key Features

- **Real-time Stock Data**: Live prices from Yahoo Finance equivalent APIs
- **Portfolio Analytics**: P/E ratios and earnings from Google Finance equivalent APIs
- **Dynamic Updates**: Automatic price refresh every 15 seconds
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **Dark/Light Theme**: User preference with localStorage persistence
- **Sector Grouping**: Intelligent portfolio organization by sector
- **Performance Optimization**: Caching, memoization, and efficient data handling
- **Error Handling**: Graceful fallbacks and user-friendly error messages

## 🏗️ Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │   Backend       │    │   External      │
│   (React/TS)    │◄──►│   (Node.js)     │◄──►│   APIs          │
│                 │    │                 │    │                 │
│ • Dashboard     │    │ • Express       │    │ • Yahoo Finance │
│ • Portfolio     │    │ • Stock Data    │    │ • Google Finance│
│ • Real-time     │    │ • Portfolio     │    │ • Alpha Vantage │
│ • Responsive    │    │ • Caching       │    │ • Web Scraping  │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 🛠️ Technology Stack

### Frontend
- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **Vite** for build tooling
- **Lucide React** for icons
- **Custom Hooks** for state management

### Backend
- **Node.js** with ES Modules
- **Express.js** framework
- **Axios** for HTTP requests
- **Cheerio** for web scraping
- **node-cache** for caching
- **Helmet** for security

### Data Sources
- **Yahoo Finance** (equivalent) - Current market prices
- **Google Finance** (equivalent) - P/E ratios and earnings
- **Alpha Vantage** - Fallback financial data API
- **Web Scraping** - Alternative data extraction method

## 📋 Requirements Fulfillment

### ✅ Core Requirements Met

| Requirement | Status | Implementation |
|-------------|--------|----------------|
| **Portfolio Table** | ✅ Complete | All required columns with sorting |
| **Real-time Updates** | ✅ Complete | 15-second automatic refresh |
| **Visual Indicators** | ✅ Complete | Green/red color coding |
| **Sector Grouping** | ✅ Complete | Collapsible sector summaries |
| **Yahoo Finance API** | ✅ Complete | Price fetching with fallbacks |
| **Google Finance API** | ✅ Complete | Fundamentals with fallbacks |
| **React.js Frontend** | ✅ Complete | Modern React with TypeScript |
| **Node.js Backend** | ✅ Complete | Express.js API server |
| **Tailwind CSS** | ✅ Complete | Responsive, modern UI |
| **TypeScript** | ✅ Complete | Full type safety |

### 📊 Portfolio Table Columns

| Column | Description | Data Source |
|--------|-------------|-------------|
| **Particulars** | Stock name and symbol | Portfolio data |
| **Purchase Price** | Original buy price | Portfolio data |
| **Quantity** | Number of shares | Portfolio data |
| **Investment** | Purchase Price × Quantity | Calculated |
| **Portfolio %** | Weight in portfolio | Calculated |
| **NSE/BSE** | Exchange code | Portfolio data |
| **CMP** | Current Market Price | Yahoo Finance API |
| **Present Value** | CMP × Quantity | Calculated |
| **Gain/Loss** | Present Value - Investment | Calculated |
| **P/E Ratio** | Price-to-Earnings | Google Finance API |
| **Latest Earnings** | Recent earnings data | Google Finance API |

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Internet connection for API calls

### 1. Clone and Setup

```bash
git clone <repository-url>
cd portfolio_dashboard
```

### 2. Backend Setup

```bash
cd backend
npm install
cp env.example .env
# Edit .env with your configuration
npm run dev
```

Backend will start on `http://localhost:5000`

### 3. Frontend Setup

```bash
# In a new terminal, from project root
npm install
npm run dev
```

Frontend will start on `http://localhost:3000`

### 4. Environment Configuration

Create `.env` file in frontend root:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

## 📁 Project Structure

```
portfolio_dashboard/
├── src/                          # Frontend source
│   ├── components/               # React components
│   │   ├── Dashboard.tsx        # Main dashboard
│   │   ├── PortfolioTable.tsx   # Portfolio table
│   │   ├── SectorSummary.tsx    # Sector grouping
│   │   └── ...                  # Other components
│   ├── hooks/                   # Custom hooks
│   ├── services/                # API services
│   ├── types/                   # TypeScript types
│   └── utils/                   # Utility functions
├── backend/                     # Backend source
│   ├── routes/                  # API routes
│   ├── services/                # Business logic
│   ├── middleware/              # Express middleware
│   └── utils/                   # Backend utilities
├── package.json                 # Frontend dependencies
└── backend/package.json         # Backend dependencies
```

## 🔄 Real-time Updates

### Update Frequency
- **Stock Prices**: Every 15 seconds
- **Fundamentals**: Every 5 minutes (cached)
- **Portfolio Metrics**: Real-time calculation

### Update Flow
```
Frontend Request → Backend API → External Finance APIs → Cache → Response
                ↓
            Fallback Data (if APIs fail)
```

## 🔒 Security Features

- **Helmet**: Security headers
- **CORS**: Configurable cross-origin requests
- **Rate Limiting**: 100 requests per 15 minutes per IP
- **Input Validation**: Comprehensive request validation
- **Error Sanitization**: No sensitive data exposure

## 📈 Performance Features

- **Intelligent Caching**: Reduce external API calls
- **Batch Operations**: Efficient bulk data updates
- **React Memoization**: Prevent unnecessary re-renders
- **Lazy Loading**: Optimized component loading
- **Compression**: Gzip compression for responses

## 🎨 UI/UX Features

- **Responsive Design**: Mobile-first approach
- **Dark/Light Theme**: User preference persistence
- **Loading States**: Smooth loading indicators
- **Error Handling**: User-friendly error messages
- **Accessibility**: ARIA labels and screen reader support
- **Smooth Animations**: CSS transitions and animations

## 🔧 API Endpoints

### Stock Data
- `GET /api/stocks/price/:symbol` - Current stock price
- `GET /api/stocks/fundamentals/:symbol` - Stock fundamentals
- `POST /api/stocks/batch-prices` - Batch price updates

### Portfolio Management
- `GET /api/portfolio/stocks` - All portfolio stocks
- `POST /api/portfolio/update-prices` - Update all prices
- `GET /api/portfolio/summary` - Portfolio summary

## 🧪 Testing

### Backend Testing
```bash
cd backend
npm test
```

### Frontend Testing
```bash
npm test
```

## 🚀 Deployment

### Frontend (Vercel/Netlify)
```bash
npm run build
# Deploy dist/ folder
```

### Backend (Docker)
```bash
cd backend
docker build -t portfolio-backend .
docker run -p 5000:5000 portfolio-backend
```

### Environment Variables for Production
```env
NODE_ENV=production
FRONTEND_URL=https://yourdomain.com
ALPHA_VANTAGE_API_KEY=your_production_key
```

## 🔮 Future Enhancements

- [ ] **WebSocket Support**: Real-time bidirectional communication
- [ ] **Database Integration**: PostgreSQL/MongoDB for data persistence
- [ ] **User Authentication**: Multi-user portfolio management
- [ ] **Advanced Analytics**: Charts, graphs, and reporting
- [ ] **Mobile App**: React Native companion app
- [ ] **Webhook Support**: External integrations
- [ ] **GraphQL API**: Alternative to REST endpoints

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Documentation**: Check the README files in each directory
- **Issues**: Open an issue on GitHub
- **Discussions**: Use GitHub Discussions for questions

## 🏆 Case Study Achievement

This project successfully demonstrates:

✅ **Full-stack Development**: React.js + Node.js architecture  
✅ **Real-time Data**: Live stock price updates  
✅ **External API Integration**: Yahoo Finance + Google Finance equivalents  
✅ **Modern Technologies**: TypeScript, Tailwind CSS, ES6+  
✅ **Performance Optimization**: Caching, memoization, efficient updates  
✅ **User Experience**: Responsive design, themes, smooth interactions  
✅ **Error Handling**: Graceful fallbacks and user-friendly messages  
✅ **Production Ready**: Security, validation, and deployment ready  

---

**Built with ❤️ for the Portfolio Dashboard Case Study** 