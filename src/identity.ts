import { type OpenCampaignsSchema } from './types.js';
import { verifyCampaignsSignature } from './crypto.js';

/**
 * Task 1.3: Create the Identity Validator
 * Fetches .well-known/opencampaigns.json via HTTPS and verifies if the pubkey matches the signature.
 */
export async function fetchAndValidateIdentity(domain: string): Promise<OpenCampaignsSchema> {
    const url = `https://${domain}/.well-known/opencampaigns.json`;

    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Failed to fetch OpenCampaigns config from ${domain}: ${response.statusText}`);
        }

        const config: OpenCampaignsSchema = await response.json();

        if (!config.publisher?.pubkey) {
            throw new Error(`Missing publisher pubkey in the config from ${domain}`);
        }

        if (!config.signature) {
            throw new Error(`Missing signature in the config from ${domain}`);
        }

        const isValid = verifyCampaignsSignature(config.campaigns, config.signature, config.publisher.pubkey);

        if (!isValid) {
            throw new Error(`Invalid signature for the campaigns defined at ${domain}.`);
        }

        return config;
    } catch (error) {
        if (error instanceof Error) {
            throw new Error(`Identity Validation Failed for ${domain}: ${error.message}`);
        }
        throw error;
    }
}
