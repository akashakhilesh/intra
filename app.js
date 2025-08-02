// Trading Application Data and Logic
class TradingApp {
    constructor() {
        this.tradingData = {
            tradingPicks: [
                {
                    symbol: "TATASTEEL",
                    companyName: "Tata Steel Limited",
                    currentPrice: 134.20,
                    entryPoint: 134.20,
                    stopLoss: 132.80,
                    targetPrice: 137.00,
                    quantity: 200,
                    technicalReason: "VWAP breakout + high volume",
                    riskReward: "1:2",
                    status: "not_entered"
                },
                {
                    symbol: "HDFC",
                    companyName: "HDFC Bank Limited",
                    currentPrice: 2770,
                    entryPoint: 2770,
                    stopLoss: 2745,
                    targetPrice: 2815,
                    quantity: 50,
                    technicalReason: "RSI bounce at support",
                    riskReward: "1:1.8",
                    status: "not_entered"
                },
                {
                    symbol: "RELIANCE",
                    companyName: "Reliance Industries Ltd",
                    currentPrice: 2550,
                    entryPoint: 2550,
                    stopLoss: 2525,
                    targetPrice: 2595,
                    quantity: 30,
                    technicalReason: "Flag breakout + trend alignment",
                    riskReward: "1:1.8",
                    status: "not_entered"
                },
                {
                    symbol: "LT",
                    companyName: "Larsen & Toubro Ltd",
                    currentPrice: 3605,
                    entryPoint: 3605,
                    stopLoss: 3580,
                    targetPrice: 3660,
                    quantity: 25,
                    technicalReason: "Pullback to 21 EMA on strong trend",
                    riskReward: "1:2.2",
                    status: "not_entered"
                },
                {
                    symbol: "ICICIBANK",
                    companyName: "ICICI Bank Limited",
                    currentPrice: 1080,
                    entryPoint: 1080,
                    stopLoss: 1065,
                    targetPrice: 1100,
                    quantity: 45,
                    technicalReason: "MACD bullish crossover + volume",
                    riskReward: "1:1.3",
                    status: "not_entered"
                }
            ],
            marketData: {
                currentTime: "10:45 AM",
                marketStatus: "OPEN",
                niftyPrice: 24850.75,
                niftyChange: "+0.45%",
                volatility: "Moderate",
                sentiment: "Bullish",
                volumeAnalysis: "Above Average"
            },
            tradingQuotes: [
                "Mastery is in execution and risk, not in prediction.",
                "No trade is better than a bad trade.",
                "Legacy is built one good decision at a time. Protect your capital.",
                "The market rewards patience and punishes greed.",
                "Your first loss is your best loss - respect the stop loss."
            ],
            performanceStats: {
                winRate: 68,
                avgRiskReward: 1.7,
                totalTrades: 127,
                bestSetup: "VWAP Breakout",
                monthlyReturn: 12.4
            }
        };

        this.settings = {
            totalCapital: 100000,
            riskPerTrade: 1.5,
            leverage: 5
        };

        this.currentQuoteIndex = 0;
    }

    init() {
        // Wait for DOM to be fully loaded
        setTimeout(() => {
            this.renderTradingPicks();
            this.setupEventListeners();
            this.updateCapitalAllocation();
            this.startMarketSimulation();
            this.displayWisdomQuote();
        }, 100);
    }

    renderTradingPicks() {
        const tbody = document.getElementById('picks-tbody');
        if (!tbody) return;

        tbody.innerHTML = '';

        this.tradingData.tradingPicks.forEach((pick, index) => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>
                    <div class="stock-info">
                        <div class="stock-symbol">${pick.symbol}</div>
                        <div class="company-name">${pick.companyName}</div>
                    </div>
                </td>
                <td class="price">₹${pick.entryPoint.toFixed(2)}</td>
                <td class="price">₹${pick.stopLoss.toFixed(2)}</td>
                <td class="price">₹${pick.targetPrice.toFixed(2)}</td>
                <td>${pick.quantity}</td>
                <td>${pick.riskReward}</td>
                <td class="technical-reason">${pick.technicalReason}</td>
                <td>
                    <span class="status-badge ${pick.status.replace('_', '-')}" 
                          data-index="${index}">
                        ${this.getStatusText(pick.status)}
                    </span>
                </td>
            `;
            tbody.appendChild(row);
        });

        // Add click event listeners to status badges
        const statusBadges = document.querySelectorAll('.status-badge');
        statusBadges.forEach(badge => {
            badge.addEventListener('click', (e) => {
                e.preventDefault();
                const index = parseInt(badge.getAttribute('data-index'));
                this.toggleTradeStatus(index);
            });
        });
    }

    getStatusText(status) {
        switch(status) {
            case 'not_entered': return 'NOT ENTERED';
            case 'entered': return 'ENTERED';
            case 'completed': return 'COMPLETED';
            default: return 'NOT ENTERED';
        }
    }

    setupEventListeners() {
        // Capital allocation controls with proper event binding
        setTimeout(() => {
            const totalCapitalInput = document.getElementById('total-capital');
            const riskPerTradeSelect = document.getElementById('risk-per-trade');
            const leverageSelect = document.getElementById('leverage');
            const nextQuoteBtn = document.getElementById('next-quote');
            const lockTradingBtn = document.getElementById('lock-trading');

            if (totalCapitalInput) {
                // Clear existing listeners and add new ones
                totalCapitalInput.removeEventListener('input', this.handleCapitalChange);
                totalCapitalInput.addEventListener('input', (e) => {
                    const value = parseFloat(e.target.value);
                    if (!isNaN(value) && value >= 50000) {
                        this.settings.totalCapital = value;
                        this.updateCapitalAllocation();
                        this.recalculateQuantities();
                    }
                });

                totalCapitalInput.addEventListener('change', (e) => {
                    const value = parseFloat(e.target.value);
                    if (!isNaN(value) && value >= 50000) {
                        this.settings.totalCapital = value;
                        this.updateCapitalAllocation();
                        this.recalculateQuantities();
                    }
                });
            }

            if (riskPerTradeSelect) {
                riskPerTradeSelect.addEventListener('change', (e) => {
                    this.settings.riskPerTrade = parseFloat(e.target.value);
                    this.updateCapitalAllocation();
                    this.recalculateQuantities();
                });
            }

            if (leverageSelect) {
                leverageSelect.addEventListener('change', (e) => {
                    this.settings.leverage = parseFloat(e.target.value);
                    this.updateCapitalAllocation();
                    this.recalculateQuantities();
                });
            }

            if (nextQuoteBtn) {
                nextQuoteBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.nextWisdomQuote();
                });
            }

            if (lockTradingBtn) {
                lockTradingBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.lockTrading();
                });
            }
        }, 200);
    }

    updateCapitalAllocation() {
        const capitalPerTrade = this.settings.totalCapital / 5;
        const buyingPower = capitalPerTrade * this.settings.leverage;
        const maxRisk = (this.settings.totalCapital * this.settings.riskPerTrade) / 100;

        const capitalPerTradeEl = document.getElementById('capital-per-trade');
        const buyingPowerEl = document.getElementById('buying-power');
        const maxRiskEl = document.getElementById('max-risk');

        if (capitalPerTradeEl) {
            capitalPerTradeEl.textContent = `₹${this.formatNumber(capitalPerTrade)}`;
        }
        if (buyingPowerEl) {
            buyingPowerEl.textContent = `₹${this.formatNumber(buyingPower)}`;
        }
        if (maxRiskEl) {
            maxRiskEl.textContent = `₹${this.formatNumber(maxRisk)}`;
        }
    }

    recalculateQuantities() {
        const capitalPerTrade = this.settings.totalCapital / 5;
        const buyingPower = capitalPerTrade * this.settings.leverage;
        const maxRisk = (this.settings.totalCapital * this.settings.riskPerTrade) / 100;

        this.tradingData.tradingPicks.forEach(pick => {
            const stopLossDistance = pick.entryPoint - pick.stopLoss;
            const riskPerShare = Math.abs(stopLossDistance);
            
            if (riskPerShare > 0) {
                const maxQuantity = Math.floor(maxRisk / riskPerShare);
                const capitalQuantity = Math.floor(buyingPower / pick.entryPoint);
                pick.quantity = Math.min(maxQuantity, capitalQuantity);
            }
        });

        this.renderTradingPicks();
    }

    toggleTradeStatus(index) {
        if (index < 0 || index >= this.tradingData.tradingPicks.length) return;
        
        const pick = this.tradingData.tradingPicks[index];
        const statuses = ['not_entered', 'entered', 'completed'];
        const currentIndex = statuses.indexOf(pick.status);
        const nextIndex = (currentIndex + 1) % statuses.length;
        pick.status = statuses[nextIndex];
        
        this.renderTradingPicks();
        this.updateRiskExposure();
        
        // Show feedback
        this.showNotification(`${pick.symbol} status updated to ${this.getStatusText(pick.status)}`, 'success');
    }

    updateRiskExposure() {
        const enteredTrades = this.tradingData.tradingPicks.filter(pick => pick.status === 'entered');
        const totalRisk = enteredTrades.reduce((sum, pick) => {
            const riskPerShare = Math.abs(pick.entryPoint - pick.stopLoss);
            return sum + (riskPerShare * pick.quantity);
        }, 0);

        const riskPercentage = (totalRisk / this.settings.totalCapital) * 100;
        const riskFill = document.querySelector('.risk-fill');
        const riskPercentageEl = document.querySelector('.risk-percentage');

        if (riskFill) {
            riskFill.style.width = `${Math.min(riskPercentage, 100)}%`;
            if (riskPercentage > 5) {
                riskFill.style.backgroundColor = '#ff4757';
            } else if (riskPercentage > 3) {
                riskFill.style.backgroundColor = '#ffb347';
            } else {
                riskFill.style.backgroundColor = '#00d084';
            }
        }

        if (riskPercentageEl) {
            riskPercentageEl.textContent = `${riskPercentage.toFixed(1)}% of Capital at Risk`;
        }
    }

    nextWisdomQuote() {
        this.currentQuoteIndex = (this.currentQuoteIndex + 1) % this.tradingData.tradingQuotes.length;
        this.displayWisdomQuote();
    }

    displayWisdomQuote() {
        const quoteEl = document.getElementById('wisdom-quote');
        if (!quoteEl) return;

        const quote = this.tradingData.tradingQuotes[this.currentQuoteIndex];
        
        quoteEl.style.transition = 'opacity 0.3s ease';
        quoteEl.style.opacity = '0';
        
        setTimeout(() => {
            quoteEl.textContent = `"${quote}"`;
            quoteEl.style.opacity = '1';
        }, 150);
    }

    lockTrading() {
        const lockBtn = document.getElementById('lock-trading');
        if (lockBtn) {
            lockBtn.textContent = 'Trading Locked ✓';
            lockBtn.disabled = true;
            lockBtn.style.backgroundColor = '#ff4757';
            lockBtn.style.cursor = 'not-allowed';
            lockBtn.style.opacity = '0.8';
        }

        // Disable all trade status toggles
        const statusBadges = document.querySelectorAll('.status-badge');
        statusBadges.forEach(badge => {
            badge.style.pointerEvents = 'none';
            badge.style.opacity = '0.5';
        });

        // Show notification
        this.showNotification('Trading locked for today. Review your strategy.', 'warning');
    }

    startMarketSimulation() {
        // Simulate minor price movements
        setInterval(() => {
            this.updateMarketData();
        }, 15000); // Update every 15 seconds

        // Update time every minute
        setInterval(() => {
            this.updateCurrentTime();
        }, 60000);
    }

    updateMarketData() {
        // Simulate small price movements
        this.tradingData.tradingPicks.forEach(pick => {
            const volatility = 0.002; // 0.2% volatility
            const change = (Math.random() - 0.5) * 2 * volatility;
            pick.currentPrice = pick.currentPrice * (1 + change);
        });

        // Update NIFTY simulation
        const niftyChange = (Math.random() - 0.5) * 0.01; // 1% max change
        const currentNifty = parseFloat(this.tradingData.marketData.niftyPrice);
        const newNifty = currentNifty * (1 + niftyChange);
        
        this.tradingData.marketData.niftyPrice = newNifty;
        this.tradingData.marketData.niftyChange = `${niftyChange > 0 ? '+' : ''}${(niftyChange * 100).toFixed(2)}%`;

        this.updateNiftyDisplay();
    }

    updateNiftyDisplay() {
        const niftyValueElements = document.querySelectorAll('.stat .value');
        const niftyEl = Array.from(niftyValueElements).find(el => el.textContent.includes('24,'));
        
        if (niftyEl) {
            const niftyPrice = this.tradingData.marketData.niftyPrice.toFixed(2);
            const niftyChange = this.tradingData.marketData.niftyChange;
            niftyEl.textContent = `${niftyPrice} (${niftyChange})`;
            
            // Update color based on change
            if (niftyChange.startsWith('+')) {
                niftyEl.className = 'value positive';
                niftyEl.style.color = '#00d084';
            } else {
                niftyEl.className = 'value negative';
                niftyEl.style.color = '#ff4757';
            }
        }
    }

    updateCurrentTime() {
        const now = new Date();
        const timeString = now.toLocaleTimeString('en-IN', { 
            hour: '2-digit', 
            minute: '2-digit',
            hour12: true 
        });
        
        const timeEl = document.querySelector('.current-time');
        if (timeEl) {
            timeEl.textContent = timeString;
        }

        // Update the picks section header time
        const picksHeader = document.querySelector('.trading-picks h2');
        if (picksHeader) {
            picksHeader.textContent = `Top 5 Intraday Picks - Live @ ${timeString}`;
        }
    }

    showNotification(message, type = 'info') {
        // Remove existing notifications
        const existingNotifications = document.querySelectorAll('.notification');
        existingNotifications.forEach(notif => notif.remove());

        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 16px 24px;
            border-radius: 8px;
            color: white;
            font-weight: 500;
            z-index: 1000;
            opacity: 0;
            transition: opacity 0.3s ease;
            max-width: 300px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
        `;

        // Set background color based on type
        switch (type) {
            case 'success':
                notification.style.backgroundColor = '#00d084';
                break;
            case 'warning':
                notification.style.backgroundColor = '#ffb347';
                break;
            case 'error':
                notification.style.backgroundColor = '#ff4757';
                break;
            default:
                notification.style.backgroundColor = '#3742fa';
        }

        document.body.appendChild(notification);

        // Fade in
        setTimeout(() => {
            notification.style.opacity = '1';
        }, 100);

        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.opacity = '0';
            setTimeout(() => {
                if (notification.parentNode) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }

    formatNumber(num) {
        if (num >= 100000) {
            return (num / 100000).toFixed(1) + 'L';
        } else if (num >= 1000) {
            return (num / 1000).toFixed(1) + 'K';
        }
        return num.toLocaleString('en-IN');
    }
}

// Initialize the application
let app;

document.addEventListener('DOMContentLoaded', function() {
    app = new TradingApp();
    app.init();
    
    // Add some interactive enhancements
    setTimeout(() => {
        addHoverEffects();
        setupKeyboardShortcuts();
    }, 300);
});

function addHoverEffects() {
    // Add hover effects to metric cards
    const metricCards = document.querySelectorAll('.metric-card');
    metricCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
            this.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.3)';
            this.style.transition = 'all 0.2s ease';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = 'none';
        });
    });

    // Add hover effects to trading picks table rows
    const observer = new MutationObserver(() => {
        const tableRows = document.querySelectorAll('.picks-table tbody tr');
        tableRows.forEach(row => {
            // Remove existing listeners to avoid duplicates
            row.onmouseenter = null;
            row.onmouseleave = null;
            
            row.addEventListener('mouseenter', function() {
                this.style.backgroundColor = '#333333';
                this.style.transition = 'background-color 0.2s ease';
            });
            
            row.addEventListener('mouseleave', function() {
                this.style.backgroundColor = 'transparent';
            });
        });
    });

    observer.observe(document.body, { childList: true, subtree: true });
}

function setupKeyboardShortcuts() {
    document.addEventListener('keydown', function(e) {
        // Alt + Q for next quote
        if (e.altKey && e.key === 'q') {
            e.preventDefault();
            if (app) app.nextWisdomQuote();
        }
        
        // Alt + L to lock trading
        if (e.altKey && e.key === 'l') {
            e.preventDefault();
            if (app) app.lockTrading();
        }
        
        // Alt + R to refresh data
        if (e.altKey && e.key === 'r') {
            e.preventDefault();
            if (app) {
                app.updateMarketData();
                app.showNotification('Market data refreshed', 'success');
            }
        }
    });
}

// Export for potential external use
window.TradingApp = TradingApp;