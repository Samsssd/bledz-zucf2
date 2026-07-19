const light = {
  text: '#f5efe0',
  background: '#16120e',
  surface: '#241c16',
  tint: '#a85423',
  accent: '#e0a857',
  muted: '#a89b86',
  border: '#3a2e24',
  tabIconDefault: '#8a7b69',
  tabIconSelected: '#e0a857',
} as const;

export default { light, dark: { ...light } };
