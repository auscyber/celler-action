# celler-action

Cache Nix derivations with [Celler](https://github.com/blitz/celler), an Attic fork.

This is a fork of [ryanccn/attic-action](https://github.com/ryanccn/attic-action) adapted to talk to a Celler
server instead of Attic. Celler's upload protocol requires clients to send the NAR info as an `X-Celler-Nar-Info`
header (or as a preamble in the request body), which the upstream `attic` client does not do. This action installs
and uses the `celler` client binary instead, which is protocol-compatible.

## Usage

Configure your Celler instance with an endpoint, a cache, and a token that can read from and write to the cache. Then, add this step to a workflow job after Nix is installed:

```yaml
- name: Setup Celler cache
  uses: auscyber/celler-action@main
  with:
    endpoint: ${{ secrets.CELLER_ENDPOINT }}
    cache: ${{ secrets.CELLER_CACHE }}
    token: ${{ secrets.CELLER_TOKEN }}
```

## Inputs

### `endpoint`

The Celler endpoint. This is the URL without the cache name.

### `cache`

The name of the Celler cache.

### `token`

The authorization token to provide to Celler (**optional**).

### `inputs-from`

Path to get the `celler` flake input from instead of `github:blitz/celler` when installing the Celler client (**optional**).

### `flake-ref`

Flake reference (installable) to install the `celler` client from instead of `github:blitz/celler#celler` (**optional**). Ignored if `inputs-from` is set.

### `push-args`

Additional command-line arguments to pass to `celler push` (**optional**).

### `skip-push`

Disable pushing new derivations to the cache automatically at the end of the job (**default is false**).

This requires you to invoke `celler push <cache>` with the paths you want to push to the cache manually.

## Outputs

None

## License

MIT
