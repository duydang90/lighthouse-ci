# Lighthouse CI Demo

A complete implementation of Lighthouse CI/CD Pipeline Integration with GitHub Actions for automated performance monitoring.

## 🚀 Features

- **Automated Performance Audits**: Run Lighthouse tests on every PR and deployment
- **Performance Budgets**: Enforce minimum scores for Performance, Accessibility, SEO, and Best Practices
- **PR Integration**: Automatic comments with audit results on pull requests
- **Historical Tracking**: Store and compare audit results over time
- **Multi-page Testing**: Test multiple pages of your application

## 📊 Performance Budgets

This project enforces the following minimum scores:
- **Performance**: 90%+
- **Accessibility**: 90%+
- **Best Practices**: 90%+
- **SEO**: 90%+
- **PWA**: 60%+ (warning level)

## 🛠️ Setup

### Prerequisites
- Node.js 18+
- GitHub repository with Actions enabled

### Local Development

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd lighthouse-ci-demo
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Run Lighthouse CI locally**
   ```bash
   npm run lighthouse
   ```

### GitHub Actions Setup

The project includes two GitHub Actions workflows:

#### 1. Basic Lighthouse CI (`lighthouse.yml`)
- Runs on every push to main and pull requests
- Performs Lighthouse audits
- Uploads results as artifacts
- Fails the build if performance budgets are not met

#### 2. PR Comment Integration (`lighthouse-comment.yml`)
- Runs only on pull requests
- Posts audit results as PR comments
- Provides quick visibility of performance metrics

### Configuration Files

#### `.lighthouserc.js`
```javascript
module.exports = {
  ci: {
    collect: {
      startServerCommand: "npm run start",
      url: ["http://localhost:3000", "http://localhost:3000/about", "http://localhost:3000/contact"],
      numberOfRuns: 3,
    },
    assert: {
      assertions: {
        "categories:performance": ["error", { minScore: 0.9 }],
        "categories:accessibility": ["error", { minScore: 0.9 }],
        "categories:best-practices": ["error", { minScore: 0.9 }],
        "categories:seo": ["error", { minScore: 0.9 }],
      },
    },
    upload: {
      target: "temporary-public-storage",
    },
  },
};
```

## 🏗️ Architecture

### Application Structure
```
├── public/
│   ├── index.html          # Home page
│   ├── about.html          # About page
│   ├── contact.html        # Contact page
│   ├── styles.css          # Optimized CSS
│   ├── script.js           # Performance-focused JS
│   └── sw.js               # Service Worker
├── .github/workflows/
│   ├── lighthouse.yml      # Basic CI workflow
│   └── lighthouse-comment.yml  # PR comment workflow
├── server.js               # Express.js server
├── .lighthouserc.js        # Lighthouse CI config
└── package.json            # Dependencies and scripts
```

### Performance Optimizations

The demo application implements several performance best practices:

- **Security Headers**: Helmet.js for security headers
- **Compression**: Gzip compression for all responses
- **Service Worker**: Caching strategy for offline support
- **Semantic HTML**: Proper heading hierarchy and ARIA labels
- **Responsive Design**: Mobile-first approach
- **Optimized Assets**: Minimal CSS and JavaScript
- **SEO Optimization**: Meta tags, structured data

## 📈 Monitoring & Results

### Viewing Results

1. **Local Testing**
   ```bash
   npm run lighthouse
   ```
   Results will be displayed in the terminal and saved to `.lighthouseci/`

2. **GitHub Actions**
   - Check the Actions tab in your repository
   - Download artifacts to view detailed reports
   - PR comments provide quick summaries

3. **Temporary Public Storage**
   - Lighthouse CI uploads results to temporary public storage
   - Links are provided in the workflow output

### Understanding Metrics

- **Performance**: Measures loading speed and runtime performance
- **Accessibility**: Checks for accessibility best practices
- **Best Practices**: Modern web development standards
- **SEO**: Search engine optimization factors
- **PWA**: Progressive Web App capabilities

## 🔧 Customization

### Adding New Pages
1. Create HTML file in `public/` directory
2. Add route to `server.js`
3. Update `.lighthouserc.js` to include new URL

### Adjusting Performance Budgets
Edit `.lighthouserc.js` assertions:
```javascript
assertions: {
  "categories:performance": ["error", { minScore: 0.85 }], // Lower threshold
  "categories:accessibility": ["warn", { minScore: 0.9 }], // Warning instead of error
}
```

### Custom Lighthouse Configuration
Add additional Lighthouse options to `.lighthouserc.js`:
```javascript
collect: {
  settings: {
    chromeFlags: '--no-sandbox --disable-dev-shm-usage',
    throttlingMethod: 'simulate',
  }
}
```

## 🚦 Troubleshooting

### Common Issues

1. **Server not starting**
   - Check if port 3000 is available
   - Ensure all dependencies are installed

2. **Lighthouse CI failing**
   - Verify server starts correctly
   - Check `startServerReadyPattern` in config
   - Increase `startServerReadyTimeout` if needed

3. **GitHub Actions failures**
   - Check Node.js version compatibility
   - Verify all required files are committed
   - Review workflow logs for specific errors

### Debug Mode
Run Lighthouse CI with debug output:
```bash
DEBUG=lhci:* lhci autorun
```

## 📚 Additional Resources

- [Lighthouse CI Documentation](https://github.com/GoogleChrome/lighthouse-ci)
- [Lighthouse Scoring Guide](https://developers.google.com/web/tools/lighthouse/scoring)
- [Web Performance Best Practices](https://web.dev/performance/)
- [GitHub Actions Documentation](https://docs.github.com/en/actions)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Ensure Lighthouse CI passes
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.