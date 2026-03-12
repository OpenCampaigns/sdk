import { describe, it, expect } from 'vitest';
import { webcrypto } from 'node:crypto';
import { generatePrivateKey, getPubKeyFromSecret, signCampaigns, verifyCampaignsSignature } from '../src/crypto.js';
import type { Campaign } from '../src/types.js';

if (!globalThis.crypto) {
    globalThis.crypto = webcrypto as any;
}

describe('Cryptography Engine', () => {
    it('generates private keys and public keys correctly', () => {
        const privKey = generatePrivateKey();
        expect(privKey.length).toBe(32); // Uint8Array of length 32

        const pubKey = getPubKeyFromSecret(privKey);
        expect(typeof pubKey).toBe('string');
        expect(pubKey.length).toBe(64); // hex representation of 32 bytes
    });

    it('signs and verifies campaigns correctly', () => {
        const privKey = generatePrivateKey();

        const campaigns: Campaign[] = [
            {
                id: 'test-camp',
                type: 'offer',
                title: 'Test',
                url: 'https://test.com',
                tags: ['test']
            }
        ];

        const signature = signCampaigns(campaigns, privKey);
        expect(signature).toBeDefined();

        const pubKey = getPubKeyFromSecret(privKey);
        const isValid = verifyCampaignsSignature(campaigns, signature, pubKey);

        expect(isValid).toBe(true);
    });

    it('rejects tampered campaigns', () => {
        const privKey = generatePrivateKey();

        const originalCampaigns: Campaign[] = [
            { id: '1', type: 'offer', title: 'Test', url: 'https://test.com', tags: [] }
        ];

        const signature = signCampaigns(originalCampaigns, privKey);
        const pubKey = getPubKeyFromSecret(privKey);

        const tamperedCampaigns: Campaign[] = [
            { id: '1', type: 'offer', title: 'TAMPERED HACK', url: 'https://test.com', tags: [] }
        ];

        const isStillValid = verifyCampaignsSignature(tamperedCampaigns, signature, pubKey);
        expect(isStillValid).toBe(false);
    });
});
