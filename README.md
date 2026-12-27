# VMogi Browser Extension & Public MCP Server

Official open-source Manifest V3 browser extension (Chrome, Firefox, Microsoft Edge) and public read-only MCP integration guide for **[VMogi](https://vmogi.com)** — 65 AI photo & video effects plus 9 free local browser photo & video tools.

- **Website:** https://vmogi.com
- **Real Before & After Showcases:** https://vmogi.com/showcases
- **All 65 AI Photo & Video Effects:** https://vmogi.com/effects
- **9 Free Local Browser Tools (zero upload, no watermark):** https://vmogi.com/free-tools
- **One-Time Credit Packs (no subscription):** https://vmogi.com/pricing
- **Public MCP Endpoint:** `https://vmogi.com/api/mcp` (`com.vmogi/photo-effects`)
- **Support:** support@vmogi.com

---

## 1. Browser Extension 

A lightweight, privacy-first Manifest V3 extension that puts VMogi one click away in your browser toolbar and right-click menu.

- **Toolbar popup:** Search and filter across Popular effects, AI Videos, Pets & Family, and 9 Free Local Browser Tools.
- **Context menu:** Right-click any page or image to jump straight to VMogi tools (AI Baby Generator, AI Pet Dance, Pet Rainbow Bridge, AI Photo Restoration, AI Hairstyle Changer, Showcases, Free Tools).
- **Minimal permissions & zero tracking:** Requests only `contextMenus`. No host permissions, no content scripts, no remote code, and zero user data collection.

### Load Unpacked Locally (Chrome / Edge / Brave)
1. Clone or download this repository.
2. Open `chrome://extensions` (or `edge://extensions`) and enable **Developer mode**.
3. Click **Load unpacked** and select the downloaded repository folder.

---

## 2. Public Read-Only MCP Server (`com.vmogi/photo-effects`)

VMogi exposes a public, no-auth Streamable HTTP MCP server listed in the [Official MCP Registry](https://registry.modelcontextprotocol.io/v0.1/servers?search=com.vmogi).

### Available Read-Only Tools
- `list_effects` — Browse all 65 live photo & video effects by category or search query.
- `get_effect_details` — Inspect options, credit cost, sample info, and canonical URL for any effect.
- `get_pricing` — Fetch live one-time credit pack pricing and per-image / per-video math.
- `predict_baby_traits` — Deterministic eye color, hair color, and adult height estimates.
- `suggest_baby_names` — Search 300+ baby names ranked by flow with a surname.

### Client Configuration (Cursor / VS Code / MCP Clients)

```json
{
  "mcpServers": {
    "vmogi": {
      "type": "streamable-http",
      "url": "https://vmogi.com/api/mcp"
    }
  }
}
```

---

## 3. Free Local Browser Tools on vmogi.com

All 9 free tools run 100% locally in your browser (nothing is uploaded, no watermark, no sign-up):
- [Before & After Photo Maker](https://vmogi.com/before-after-photo-maker)
- [Video Frame & Cover Extractor](https://vmogi.com/video-frame-extractor)
- [9:16 Vertical Photo Framer (No Crop)](https://vmogi.com/vertical-photo-framer)
- [Photo Crop, Resize & Format Converter](https://vmogi.com/photo-crop-resize-tool)
- [Baby Height, Eye Color, Hair Color, Gender Quiz & Name Generator](https://vmogi.com/free-tools)

## License

MIT License — see [LICENSE](./LICENSE).
