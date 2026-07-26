# n8n-nodes-verificaremail

This is an n8n community node. It lets you verify email addresses with [Emailable](https://emailable.com) in your n8n workflows.

Emailable is an email verification service that checks whether an address is real, deliverable and safe to send to, without sending a message to it.

[n8n](https://n8n.io/) is a [fair-code licensed](https://docs.n8n.io/reference/license/) workflow automation platform.

[Installation](#installation)
[Operations](#operations)
[Credentials](#credentials)
[Compatibility](#compatibility)
[Usage](#usage)
[Resources](#resources)
[Version history](#version-history)

## Installation

Follow the [installation guide](https://docs.n8n.io/integrations/community-nodes/installation/) in the n8n community nodes documentation.

In short: go to **Settings > Community Nodes**, select **Install**, and enter `n8n-nodes-verificaremail`.

## Operations

* **Verify Email** — takes an email address and returns Emailable's verification result for it.

The node runs once per input item and adds a boolean `deliverable` field to Emailable's response, set to `true` when `state` is `deliverable`. This makes it easy to branch with an **If** node without parsing the state string yourself.

The node is also exposed as an AI tool (`usableAsTool`), so it can be attached to an AI Agent node.

## Credentials

You need an Emailable account and an API key.

1. Sign up at [emailable.com](https://emailable.com).
2. Copy your API key from the dashboard.
3. In n8n, create a new **Verificar Email API** credential and paste the key.

The key is sent as the `api_key` query parameter on every request, which is what Emailable's API expects. Use the credential's **Test** button to confirm it works — it calls the `/account` endpoint.

## Compatibility

Requires n8n 1.0 or later (nodes API version 1). Built and tested against the current n8n release.

## Usage

Feed the node any list of items that contains an email address and map that field to the **Email Address** parameter, for example `{{ $json.email }}`.

Empty addresses raise an error for that item. Enable **Continue On Fail** on the node if you would rather collect errors in the output than stop the workflow: failed items are emitted with an `error` field instead.

Emailable bills per verification, so consider deduplicating your input list before running large batches.

If you are new to n8n, the [Try it out](https://docs.n8n.io/try-it-out/) documentation is a good starting point.

## Resources

* [n8n community nodes documentation](https://docs.n8n.io/integrations/#community-nodes)
* [Emailable API documentation](https://emailable.com/docs/api)

## Version history

### 0.1.0

Initial release: single **Verify Email** operation with API key authentication.

## License

[MIT](LICENSE.md)
