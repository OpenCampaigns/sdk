import { type Campaign } from './types.js';

/**
 * Task 1.2: URL Constructor
 * Merges the base url with the tracking.parameters array into a valid query string.
 * This is crucial for multi-parameter affiliate tracking (e.g., Mercado Livre, Amazon).
 */
export function constructTrackingUrl(campaign: Campaign): string {
    if (!campaign.url) {
        throw new Error('Campaign URL is missing');
    }

    const generatedUrl = new URL(campaign.url);

    if (campaign.tracking?.parameters && campaign.tracking.parameters.length > 0) {
        campaign.tracking.parameters.forEach((param: any) => {
            generatedUrl.searchParams.set(param.key, param.value);
        });
    }

    return generatedUrl.toString();
}
