import { SimplePool } from 'nostr-tools/pool';
import { type Filter } from 'nostr-tools/filter';
import { verifyEvent } from 'nostr-tools/pure';

/**
 * Task 1.5: Implement Nostr Relay Client
 * Logic to publish and subscribe to specific event Kinds (suggested: 27333).
 */

const OPENCAMPAIGNS_KIND = 30078;

export class NostrRelayClient {
    private pool: SimplePool;
    private relays: string[];

    constructor(relays: string[]) {
        this.pool = new SimplePool();
        this.pool.verifyEvent = verifyEvent;
        this.relays = relays;
    }

    /**
     * Publishes a signed event to the relays.
     */
    async publishEvent(event: any): Promise<void> {
        try {
            await Promise.any(this.pool.publish(this.relays, event));
        } catch (error) {
            console.error('Failed to publish event to any relay', error);
            throw error;
        }
    }

    /**
     * Subscribes to OpenCampaigns events.
     * Optionally filters by domain for better relay indexing performance.
     */
    subscribeToCampaigns(onEvent: (event: any) => void, domain?: string) {
        const filter: Filter = {
            kinds: [OPENCAMPAIGNS_KIND],
            '#t': ['opencampaigns'],
            limit: 100
        };

        if (domain) {
            filter['#d'] = [domain];
        }

        const sub = this.pool.subscribeMany(this.relays, filter, {
            onevent(event: any) {
                onEvent(event);
            },
            oneose() {
                console.log('eose received');
            }
        });

        return sub;
    }

    close() {
        this.pool.close(this.relays);
    }
}
