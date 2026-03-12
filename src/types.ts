export interface TrackingParameter {
    key: string;
    value: string;
}

export interface TrackingSettings {
    engine: string;
    parameters: TrackingParameter[];
}

export interface Asset {
    type: string;
    url: string;
}

export interface Campaign {
    id: string;
    type: 'offer' | 'affiliate';
    title: string;
    description?: string;
    url: string;
    image?: string;
    image_fallback?: string;
    assets?: Asset[];
    tags: string[];
    expires?: string;
    tracking?: TrackingSettings;
}

export interface Publisher {
    name: string;
    website: string;
    pubkey: string; // Hex-encoded Nostr public key
}

export interface OpenCampaignsSchema {
    version: string;
    publisher: Publisher;
    campaigns: Campaign[];
    signature?: string; // Schnorr signature of the campaigns array
}
