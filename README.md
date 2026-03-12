# @opencampaigns/sdk

The Core Engine for the OpenCampaigns decentralized ad network.

This SDK provides all necessary tools for merchants, publishers, and platforms to interface with the OpenCampaigns protocol.

## Features
- **Cryptography**: Schnorr signatures (secp256k1) validation matching Nostr events.
- **Nostr Relay Client**: Subscribe to and publish Kind 27333 campaign events.
- **Identity Validator**: Fetch `/.well-known/opencampaigns.json` and verify the publisher's pubkey.
- **IPFS Bridge**: Resolves CIDs to active HTTP gateways.
- **Tracking Engine**: Dynamically appends affiliate and tracking data securely to campaign URLs.

## License
MIT
