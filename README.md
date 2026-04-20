# Angular Multi Environment Demo

This demo app shows how to configure Angular for multiple environments:
- TEST
- UAT
- PROD

## Setup

```bash
npm install
```

## Run the app

```bash
npm run start:test
npm run start:uat
npm run start:prod
```

## Build the app

```bash
npm run build:test
npm run build:uat
npm run build:prod
```

## How it works

The app imports `src/environments/environment.ts` in the component.
Angular replaces that file during `serve` or `build` depending on the selected configuration in `angular.json`.

Environment files:
- `environment.test.ts`
- `environment.uat.ts`
- `environment.prod.ts`
