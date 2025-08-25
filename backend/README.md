# Portfolio Dashboard Backend API

A robust Node.js backend API for the Portfolio Dashboard that provides real-time stock data from multiple financial sources including Yahoo Finance and Google Finance equivalents.

## 🚀 Features

- **Real-time Stock Data**: Fetch current market prices and fundamentals
- **Multiple Data Sources**: Yahoo Finance, Google Finance, and Alpha Vantage fallback
- **Portfolio Management**: CRUD operations for portfolio stocks
- **Intelligent Caching**: Reduce API calls with configurable caching
- **Rate Limiting**: Protect against API abuse
- **Comprehensive Error Handling**: Graceful error handling with detailed logging
- **Security**: Helmet, CORS, and input validation
- **Performance**: Compression and optimized data processing

## 🛠️ Technology Stack

- **Runtime**: Node.js (ES Modules)
- **Framework**: Express.js
- **Data Fetching**: Axios with Cheerio for web scraping
- **Caching**: node-cache for in-memory caching
- **Security**: Helmet, CORS, rate limiting
- **Validation**: Custom validation middleware
- **Error Handling**: Comprehensive error handling middleware

## 📋 Prerequisites

- Node.js 18+ 
- npm or yarn
- Internet connection for external API calls

## 🚀 Quick Start

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Environment Setup

Copy the environment example file and configure your settings:

```bash
cp env.example .env
```

Edit `.env` with your configuration:

```env
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
ALPHA_VANTAGE_API_KEY=your_api_key_here
```

### 3. Start Development Server

```bash
npm run dev
```

The server will start on `http://localhost:5000`

### 4. Production Build

```bash
npm start
```

## 📚 API Endpoints

### Health Check
- `GET /health` - Server health status

### Stock Data
- `GET /api/stocks/price/:symbol` - Get current stock price
- `GET /api/stocks/fundamentals/:symbol` - Get stock fundamentals (P/E ratio, earnings)
- `POST /api/stocks/batch-prices` - Batch update multiple stock prices
- `POST /api/stocks/batch-fundamentals` - Batch update multiple stock fundamentals

### Portfolio Management
- `GET /api/portfolio/stocks` - Get all portfolio stocks
- `POST /api/portfolio/update-prices` - Update prices for all portfolio stocks
- `GET /api/portfolio/summary` - Get portfolio summary and metrics
- `GET /api/portfolio/stocks/:symbol` - Get specific stock details
- `POST /api/portfolio/stocks` - Add new stock to portfolio
- `PUT /api/portfolio/stocks/:symbol` - Update existing stock
- `DELETE /api/portfolio/stocks/:symbol` - Remove stock from portfolio

## 🔧 Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | 5000 |
| `NODE_ENV` | Environment mode | development |
| `FRONTEND_URL` | Frontend URL for CORS | http://localhost:3000 |
| `ALPHA_VANTAGE_API_KEY` | Alpha Vantage API key | undefined |

### Cache Configuration

- **Default TTL**: 5 minutes
- **Check Period**: 10 minutes
- **Price Cache**: 30 seconds (frequent updates)
- **Fundamentals Cache**: 5 minutes (stable data)

## 📊 Data Sources

### Primary Sources
1. **Yahoo Finance**: Current market prices
2. **Google Finance**: P/E ratios and earnings data

### Fallback Sources
1. **Alpha Vantage**: Alternative financial data API
2. **Mock Data**: Local fallback for development/testing

### Data Flow
```
Request → Cache Check → Primary API → Fallback API → Mock Data → Response
```

## 🚨 Error Handling

The API includes comprehensive error handling:

- **Validation Errors**: Input validation with detailed error messages
- **API Errors**: Graceful handling of external API failures
- **Network Errors**: Timeout and connection error handling
- **Rate Limiting**: 429 responses with retry information
- **Logging**: Detailed error logging for debugging

## 🔒 Security Features

- **Helmet**: Security headers
- **CORS**: Configurable cross-origin requests
- **Rate Limiting**: 100 requests per 15 minutes per IP
- **Input Validation**: Comprehensive request validation
- **Error Sanitization**: No sensitive data in error responses

## 📈 Performance Features

- **Intelligent Caching**: Reduce external API calls
- **Batch Operations**: Efficient bulk data updates
- **Compression**: Gzip compression for responses
- **Async Operations**: Non-blocking I/O operations
- **Memory Management**: Efficient cache cleanup

## 🧪 Testing

```bash
npm test
```

## 📝 API Response Format

### Success Response
```json
{
  "success": true,
  "data": {...},
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### Error Response
```json
{
  "success": false,
  "error": "Error message",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "path": "/api/endpoint",
  "method": "GET"
}
```

## 🔄 Real-time Updates

The API supports real-time portfolio updates:

- **Automatic Updates**: Background price updates every 15 seconds
- **WebSocket Ready**: Architecture supports WebSocket implementation
- **Batch Updates**: Efficient bulk operations for multiple stocks
- **Cache Invalidation**: Smart cache management for fresh data

## 🚀 Deployment

### Docker (Recommended)
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

### Environment Variables for Production
```env
NODE_ENV=production
PORT=5000
FRONTEND_URL=https://yourdomain.com
ALPHA_VANTAGE_API_KEY=your_production_key
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details

## 🆘 Support

For issues and questions:
- Check the API documentation
- Review error logs
- Open an issue on GitHub

## 🔮 Future Enhancements

- [ ] WebSocket support for real-time updates
- [ ] Database integration (PostgreSQL/MongoDB)
- [ ] User authentication and portfolios
- [ ] Advanced analytics and reporting
- [ ] Webhook support for external integrations
- [ ] GraphQL API endpoint
- [ ] Redis caching for distributed deployments 