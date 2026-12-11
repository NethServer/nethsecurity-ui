# nethsecurity-ui

This repository contains user interface for [NethSecurity](https://github.com/NethServer/nethsecurity) and [NethSecurity Controller](https://github.com/NethServer/nethsecurity-controller).

Purpose of each interface:

- **Standalone**: it's provided when connecting to a NethSecurity unit
- **Controller**: allows you to manage multiple NethSecurity units

## Contributing

See [the contributing guide](CONTRIBUTING.md) for detailed instruction on how to get started.

Contributing it's not a matter of coding, please feel free to open issues or discussions if you need anything! Please be aware that off-topic conversations will be closed.

### Build

The build needs the Node.js version pinned in `.nvmrc`, [nvm](https://github.com/nvm-sh/nvm) picks it up automatically:

```bash
nvm install
npm ci
npm run build
```

If build passes you'll find the build in `./dist`. The Standalone UI is built by default, to build the Controller UI run `VITE_UI_MODE=controller npm run build` instead.

Alternatively, you can fetch the latest builds from the "Artifacts" section of the [GitHub builds](https://github.com/NethServer/nethsecurity-ui/actions/workflows/ci.yml).

## Release

Release is a process handled automatically by release please, ran by GitHub Actions.
A PR that writes the changelog and bumps the version is awaiting to be merged at every commit on main.
Once merged, the release will be automatically created. To fill the release notes, please refer to
the [contributing guide](CONTRIBUTING.md).

## License

All the repo is licensed under [GPL 3.0 or later](LICENSE) license.
