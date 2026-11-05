import { ExpoRoot } from 'expo-router';

export default function App() {
  const context = require.context('./src/app');
  return <ExpoRoot context={context} />;
}
