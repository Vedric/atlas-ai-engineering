# Private hosting on a Linux machine

Use this option to open Atlas without a ChatGPT or GitHub account. The guide stays on a machine that you control. No GitHub publication is required.

## Before you begin

The Linux host and the phone need to be on the same Tailscale network. Verify that only intended users and devices may reach the chosen port under your network policy. Tailscale Serve does not add a separate application login. Anyone permitted to reach the endpoint can read its contents. Offline copies may remain on devices after network access is revoked.

You need an existing Tailscale installation, permission to use Serve, HTTPS certificates enabled for the network, and an unused port. If you have existing Serve or Funnel routes, choose a separate port. Do not replace a current route. Consult the [Serve reference](https://tailscale.com/docs/reference/tailscale-cli/serve) before changing any network configuration.

## Start the static site

Extract the archive into a fresh folder on the Linux host and enter the directory containing this file. Keep the directory dedicated to the guide. Check your current configuration.

```sh
tailscale status
tailscale serve status
tailscale funnel status
ls docs/index.html
```

If TCP port 8443 is unused and your policy allows the intended devices, serve just the static assets through Serve. Use the actual absolute directory printed by `pwd -P`. Do not point Serve at a home directory or the repository root.

```sh
sudo tailscale serve --bg --https=8443 "$(pwd -P)/docs"
tailscale serve status
```

Open the HTTPS address reported by Serve, including the port, with `/index.html` appended. Do not enable Funnel for a private installation. Network settings may require an administrator to approve HTTPS first.

## Install on an iPhone

Connect Tailscale. Open the HTTPS address in Safari. From the share menu, choose **Add to Home Screen**, then **Open as Web App** and **Add**. Launch the new icon once while connected. Open the progress panel in the top right and check that offline availability is confirmed. Close the app, disconnect the network and reopen it to verify the cache. External links still require Internet access.

[Apple instructions](https://support.apple.com/fr-fr/guide/iphone/iph42ab2f3a7/ios)

## Stop only this route

From the same directory, check the active route before removing it.

```sh
sudo tailscale serve --https=8443 "$(pwd -P)/docs" off
tailscale serve status
```

Removing the network route does not erase previously downloaded assets. Clear the browser's site data on a device if needed. Doing so also clears that device's local progress.
