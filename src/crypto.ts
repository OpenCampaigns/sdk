import { generateSecretKey, getPublicKey, finalizeEvent, verifyEvent, getEventHash } from 'nostr-tools/pure';
import { type Campaign } from './types.js';

/**
 * Task 1.1: Implement Schnorr Signature module (secp256k1) using nostr-tools.
 */

/**
 * Generates a new random private key (for testing or initial setup).
 * @returns Uint8Array containing the private key.
 */
export function generatePrivateKey(): Uint8Array {
    return generateSecretKey();
}

/**
 * Derives the public key from a given private key.
 * @param privateKey Uint8Array of the private key
 * @returns Hex-encoded public key
 */
export function getPubKeyFromSecret(privateKey: Uint8Array): string {
    return getPublicKey(privateKey);
}

/**
 * Signs the campaigns array using Schnorr signatures (secp256k1).
 * 
 * We serialize the campaigns array to a deterministic JSON string as the payload.
 * In a real-world Nostr context, we usually sign an "event", but verifying a generic
 * JSON payload can be done by treating it as the message hash or wrapping it in a Nostr event format.
 */
export function signCampaigns(campaigns: Campaign[], privateKey: Uint8Array): string {
    const pubkey = getPublicKey(privateKey);
    const eventTemplate = {
        kind: 27333,
        created_at: 0, // Deterministic timestamp for JSON manifest validation
        tags: [],
        content: JSON.stringify(campaigns),
    };
    const signedEvent = finalizeEvent(eventTemplate, privateKey);
    return signedEvent.sig;
}

export function verifyCampaignsSignature(campaigns: Campaign[], signature: string, pubkey: string): boolean {
    try {
        const eventTemplate = {
            kind: 27333,
            created_at: 0,
            tags: [],
            content: JSON.stringify(campaigns),
            pubkey: pubkey
        };
        const id = getEventHash(eventTemplate as any);
        const eventToVerify = {
            ...eventTemplate,
            id,
            sig: signature
        };
        return verifyEvent(eventToVerify as any);
    } catch {
        return false;
    }
}
