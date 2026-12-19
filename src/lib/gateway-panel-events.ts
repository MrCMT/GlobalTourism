export type GatewayPanelName = 'attend' | 'travel' | 'participate';

declare global {
  interface WindowEventMap {
    'as:gateway-panel': CustomEvent<{ panel: GatewayPanelName }>;
  }
}

export function openGatewayPanel(panel: GatewayPanelName) {
  window.dispatchEvent(new CustomEvent('as:gateway-panel', { detail: { panel } }));
}
