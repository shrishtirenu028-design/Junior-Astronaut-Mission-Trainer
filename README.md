# Junior Astronaut Mission Trainer

A colorful 3D space adventure for young explorers. Choose an astronaut and destination, learn the cockpit controls, then drive a rover around a Mars outpost and solve short science challenges.

Built with React, TypeScript, Vite, Three.js, React Three Fiber, drei, and Tailwind CSS.

## Run locally

```sh
npm install
npm run dev
```

## Production build

```sh
npm run build
npm run preview
```

## Gameplay

- Flight school responds to WASD, arrow keys, or dragging the on-screen joystick; the launch button appears after the three control tips.
- The rover uses WASD or arrow keys to drive, Space or Shift to boost, and E to interact. Touch screens have a joystick and boost button.
- Follow the beacon to the active station, complete its quick science challenge, and earn XP and stars.
- Progress, unlocked levels, resources, badges, and collected energy cells save in browser local storage.
- Music, sound effects, and spoken guidance have separate controls.

## Android

The Capacitor Android project is included. After installing Android Studio, the Android SDK, and a Java toolchain, run:

```sh
npm run cap:sync
npm run cap:open:android
```
