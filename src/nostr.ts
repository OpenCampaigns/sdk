import { SimplePool } from 'nostr-tools/pool';
import { type Filter } from 'nostr-tools/filter';

/**
 * Task 1.5: Implement Nostr Relay Client
 * Logic to publish and subscribe to specific event Kinds (suggested: 27333).
 */

const OPENCAMPAIGNS_KIND = 27333;

export class NostrRelayClient {
    private pool: SimplePool;
    private relays: string[];

    constructor(relays: string[]) {
        this.pool = new SimplePool();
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
     */
    subscribeToCampaigns(onEvent: (event: any) => void) {
        const filter: Filter = {
            kinds: [OPENCAMPAIGNS_KIND],
            limit: 100
        };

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
