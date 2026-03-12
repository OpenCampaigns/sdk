import { describe, it, expect } from 'vitest';
import { constructTrackingUrl } from '../src/tracking.js';
import type { Campaign } from '../src/types.js';

describe('Tracking Engine', () => {
    it('appends simple parameters to URLs without query strings', () => {
        const campaign: Campaign = {
            id: '1',
            type: 'offer',
            title: 'Test',
            url: 'https://example.com/product',
            tags: [],
            tracking: {
                engine: 'custom',
                parameters: [
                    { key: 'utm_source', value: 'opencampaigns' },
                    { key: 'aff_id', value: '12345' }
                ]
            }
        };

        const result = constructTrackingUrl(campaign);
        expect(result).toBe('https://example.com/product?utm_source=opencampaigns&aff_id=12345');
    });

    it('merges parameters safely when URLs already have queries', () => {
        const campaign: Campaign = {
            id: '2',
            type: 'offer',
            title: 'Test 2',
            url: 'https://example.com/product?existing=1',
            tags: [],
            tracking: {
                engine: 'custom',
                parameters: [
                    { key: 'utm_source', value: 'opencampaigns' }
                ]
            }
        };

        const result = constructTrackingUrl(campaign);
        expect(result).toBe('https://example.com/product?existing=1&utm_source=opencampaigns');
    });

    it('returns the exact URL if no tracking parameters are defined', () => {
        const campaign: Campaign = {
            id: '3',
            type: 'affiliate',
            title: 'Test 3',
            url: 'https://example.com/affiliate',
            tags: []
        };

        const result = constructTrackingUrl(campaign);
        expect(result).toBe('https://example.com/affiliate');
    });
});
