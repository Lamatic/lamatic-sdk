# Lamatic SDKs

Official SDKs for running [Lamatic](https://lamatic.ai) flows from your own code.

| Language | Install | Docs |
|---|---|---|
| TypeScript / JavaScript | `npm install lamatic` | [Guide](typescript/README.md) · [Package](https://www.npmjs.com/package/lamatic) |
| Python | `pip install lamatic` | [Guide](python/README.md) · [Package](https://pypi.org/project/lamatic/) |
| Go | `go get github.com/Lamatic/lamatic-sdk/go/pkg/lamatic@latest` | [Guide](go/README.md) · [Package](https://pkg.go.dev/github.com/Lamatic/lamatic-sdk/go/pkg/lamatic) |

All three offer the same features with the same behaviour. [PARITY.md](PARITY.md)
lists what each one calls things and how they behave.

## Layout

```
typescript/   npm package `lamatic`
python/       PyPI package `lamatic`
go/           Go module github.com/Lamatic/lamatic-sdk/go
fixtures/     recorded API responses shared by the tests
```

## Releases

Each SDK is versioned and released on its own. Push a tag from `main`:

| SDK | Tag | Published to |
|---|---|---|
| TypeScript | `ts/v1.2.3` | npm |
| Python | `py/v1.2.3` | PyPI |
| Go | `go/v1.2.3` | the Go module proxy (the tag is the release) |

The release workflow checks TypeScript tags against `typescript/package.json`
and Python tags against `python/lamatic/__init__.py`. The Go module version
comes from the `go/v*` tag.

## Contributing

A change to the API surface needs all three SDKs updated in the same pull
request, plus [PARITY.md](PARITY.md). Each folder explains how to run its tests.

## License

MIT. See [LICENSE](LICENSE). Each SDK folder carries a copy so it is included in
its published package.
