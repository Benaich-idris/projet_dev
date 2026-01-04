import axios from 'axios';

// const BASE_URL = 'https://cryptopanic.com/api/v1'; // Example for future

export const fetchNews = async () => {
    try {
        // Mock response for initial dev
        // Simulating network delay
        await new Promise(resolve => setTimeout(resolve, 1000));

        return [
            {
                id: 1,
                title: 'Bitcoin Surpasses $100k Benchmark Amidst Institutional FOMO',
                source: 'CryptoDaily',
                published_at: '2025-01-04T10:00:00Z',
                image: 'https://picsum.photos/seed/btc1/400/300',
                content: "Bitcoin has officially broken the $100,000 barrier, marking a historic milestone in the history of cryptocurrency. Driven by massive institutional adoption and the approval of sovereign wealth funds allocating assets to BTC, the digital gold has proven its resilience.\n\nAnalysts predict that this is just the beginning of a super-cycle that could see prices reaching $150k by mid-year. The market sentiment is currently at 'Extreme Greed', with volumes reaching record highs across all major exchanges."
            },
            {
                id: 2,
                title: 'Ethereum 3.0 Roadmap Unveiled: Sharding Scaling Solutions',
                source: 'CoinDesk',
                published_at: '2025-01-04T09:30:00Z',
                image: 'https://picsum.photos/seed/eth2/400/300',
                content: "The Ethereum Foundation has released the highly anticipated roadmap for Ethereum 3.0. The new upgrade focuses primarily on Danksharding and statelessness, aiming to reduce gas fees to near-zero for Layer 2 transactions.\n\nVitalik Buterin emphasized that this upgrade will finally solve the blockchain trilemma, offering security, scalability, and decentralization without compromise. Developers are already testing the new features on the Goerli testnet."
            },
            {
                id: 3,
                title: 'DeFi TVL Reaches All-Time High of $300 Billion',
                source: 'The Block',
                published_at: '2025-01-03T18:45:00Z',
                image: 'https://picsum.photos/seed/defi3/400/300',
                content: "Decentralized Finance (DeFi) protocols have seen a massive influx of capital, pushing the Total Value Locked (TVL) to a staggering $300 billion. \n\nLeading the charge are liquid staking protocols and real-world asset (RWA) tokenization platforms. Yields have stabilized, attracting more conservative investors who were previously wary of the sector's volatility."
            },
            {
                id: 4,
                title: 'Regulatory Clarity: New US Bill Proposes Clear Crypto Framework',
                source: 'Bloomberg Crypto',
                published_at: '2025-01-03T15:20:00Z',
                image: 'https://picsum.photos/seed/reg4/400/300',
                content: "A bipartisan bill introduced in the US Senate aims to finally provide regulatory clarity for the digital asset industry. The proposed framework classifies most cryptocurrencies as commodities, placing them under the jurisdiction of the CFTC.\n\nIndustry leaders have welcomed the move, stating that clear rules of the road will encourage innovation and keep crypto businesses within the United States."
            },
            {
                id: 5,
                title: 'Solana Mobile Saga 3 Sold Out in Minutes',
                source: 'TechCrunch',
                published_at: '2025-01-03T12:00:00Z',
                image: 'https://picsum.photos/seed/sol5/400/300',
                content: "Solana's latest web3 smartphone, the Saga 3, has sold out its initial batch within minutes of launch. The device features integrated hardware wallet security and a dedicated dApp store. Initial reviews praise the sleek design and seamless wallet integration."
            },
            {
                id: 6,
                title: 'NFT Market Rebounds: Punks Floor Price up 50%',
                source: 'NFT Now',
                published_at: '2025-01-02T16:30:00Z',
                image: 'https://picsum.photos/seed/nft6/400/300',
                content: "Blue-chip NFT collections are seeing a resurgence in volume and floor prices. CryptoPunks led the rally with a 50% increase in floor price over the last week. The renewal of interest suggests that collectors are returning to digital art/collectibles as a store of value."
            },
            {
                id: 7,
                title: 'Coinbase Launches International Derivatives Exchange',
                source: 'The Block',
                published_at: '2025-01-02T09:15:00Z',
                image: 'https://picsum.photos/seed/coin7/400/300',
                content: "Coinbase has announced the launch of its derivatives exchange for institutional clients in eligible jurisdictions outside the US, offering perpetual futures for BTC and ETH. This move is seen as a strategic pivot to capture global trading volume."
            },
            {
                id: 8,
                title: 'Ripple IPO Rumors Heat Up Again',
                source: 'CNBC',
                published_at: '2025-01-01T14:45:00Z',
                image: 'https://picsum.photos/seed/xrp8/400/300',
                content: "Rumors of a Ripple Initial Public Offering (IPO) have resurfaced following a closed-door meeting with SEC officials. XRP price surged 10% on the news. Analysts believe an IPO could legitimize the company further in traditional finance."
            },
            {
                id: 9,
                title: 'MicroStrategy Buys Another 1000 BTC',
                source: 'Coindesk',
                published_at: '2025-01-01T10:00:00Z',
                image: 'https://picsum.photos/seed/mstr9/400/300',
                content: "MicroStrategy has continued its Bitcoin accumulation strategy, purchasing an additional 1000 BTC at an average price of $95,000. Michael Saylor reiterated his conviction that Bitcoin is the superior store of value for corporate treasuries."
            }
        ];
    } catch (error) {
        console.error('Error fetching news', error);
        return [];
    }
};
