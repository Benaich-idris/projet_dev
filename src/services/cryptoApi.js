import axios from 'axios';

// const BASE_URL = 'https://api.coingecko.com/api/v3';

export const fetchMarketData = async () => {
    try {
        // Mock response
        await new Promise(resolve => setTimeout(resolve, 1000));

        return [
            {
                id: 'bitcoin',
                symbol: 'btc',
                name: 'Bitcoin',
                current_price: 98500,
                price_change_percentage_24h: 2.5,
                market_cap_rank: 1,
                image: 'https://assets.coingecko.com/coins/images/1/large/bitcoin.png'
            },
            {
                id: 'ethereum',
                symbol: 'eth',
                name: 'Ethereum',
                current_price: 5400,
                price_change_percentage_24h: 1.2,
                market_cap_rank: 2,
                image: 'https://assets.coingecko.com/coins/images/279/large/ethereum.png'
            },
            {
                id: 'solana',
                symbol: 'sol',
                name: 'Solana',
                current_price: 320,
                price_change_percentage_24h: -1.5,
                market_cap_rank: 3,
                image: 'https://assets.coingecko.com/coins/images/4128/large/solana.png'
            },
            {
                id: 'binancecoin',
                symbol: 'bnb',
                name: 'BNB',
                current_price: 650,
                price_change_percentage_24h: 0.8,
                market_cap_rank: 4,
                image: 'https://assets.coingecko.com/coins/images/825/large/bnb-icon2_2x.png'
            },
            {
                id: 'ripple',
                symbol: 'xrp',
                name: 'XRP',
                current_price: 1.15,
                price_change_percentage_24h: 5.4,
                market_cap_rank: 5,
                image: 'https://assets.coingecko.com/coins/images/44/large/xrp-symbol-white-128.png'
            },
        ];
    } catch (error) {
        console.error('Error fetching market data', error);
        return [];
    }
};
