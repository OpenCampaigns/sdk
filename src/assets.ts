/**
 * Task 1.6: Asset Resolver
 * Utility to detect if a string is a URL or a CID and return a usable web link.
 */

// Default IPFS gateways to fallback against
const DEFAULT_GATEWAYS = [
    'https://ipfs.io/ipfs/',
    'https://cloudflare-ipfs.com/ipfs/',
    'https://gateway.pinata.cloud/ipfs/'
];

export interface ResolveOptions {
    gateways?: string[];
    preferredGatewayIndex?: number;
}

/**
 * Resolves an asset URI (ipfs://, HTTP, or raw CID) into a workable HTTP URL.
 * 
 * @param uri The incoming URI (e.g., 'ipfs://Qm...', 'https://...', or 'Qm...')
 * @param options Resolution options (like custom gateways)
 * @returns An HTTP(s) URL that can be used in an <img> or <a> tag
 */
export function resolveAssetUri(uri: string, options?: ResolveOptions): string {
    if (!uri) return '';

    const gateways = options?.gateways || DEFAULT_GATEWAYS;
    let gatewayIndex = options?.preferredGatewayIndex || 0;

    // Safety check on gateway index
    if (gatewayIndex < 0 || gatewayIndex >= gateways.length) {
        gatewayIndex = 0;
    }

    const gateway = gateways[gatewayIndex];

    // If it's already a web link, just return it
    if (uri.startsWith('http://') || uri.startsWith('https://')) {
        return uri;
    }

    // If it's an explicitly formatted ipfs:// protocol string
    if (uri.startsWith('ipfs://')) {
        const cid = uri.replace('ipfs://', '');
        return `${gateway}${cid}`;
    }

    // If it looks like a CID (basic heuristic: starts with Qm or bafy)
    // This is a simplistic check. In production, a CID validation library is better.
    if (uri.startsWith('Qm') || uri.startsWith('bafy')) {
        return `${gateway}${uri}`;
    }

    // Fallback: return as-is (might be a relative path or something we can't handle)
    return uri;
}

/**
 * Task 1.7: Media Validation
 * Validates that the linked images meet minimum/maximum size requirements.
 * Note: Since this is an isomorphic SDK, actually checking the image dimensions 
 * requires fetching the image. This function does a HEAD request to check content-length
 * if validating size, or it returns a Promise<boolean> if validating dimensions via an Image object (browser only).
 * 
 * For the MVP, we'll validate the URL structure and optionally file size via HEAD.
 */
export async function validateMediaConstraints(
    url: string,
    maxSizeBytes: number = 5 * 1024 * 1024 // 5MB default
): Promise<boolean> {
    try {
        const resolvedUrl = resolveAssetUri(url);

        // In a pure Node environment or without fetching, we might just trust the URL structurally.
        // For a real size check, we do a HEAD request:
        const response = await fetch(resolvedUrl, { method: 'HEAD' });

        if (!response.ok) {
            return false;
        }

        const contentLength = response.headers.get('content-length');
        if (contentLength) {
            const size = parseInt(contentLength, 10);
            if (size > maxSizeBytes) {
                return false;
            }
        }

        return true;
    } catch (error) {
        console.error('Failed to validate media:', error);
        return false;
    }
}
