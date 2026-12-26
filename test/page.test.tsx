import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import Home from "@/app/page";
import messages from "@/messages/en.json";

describe("home page", () => {
  it("states that nothing is audited or built yet and links the three repos", () => {
    const html = renderToStaticMarkup(<Home />);
    expect(html).toContain(messages.status);
    expect(html).toContain("Network: testnet");
    expect(html.match(/github\.com\/RemitGrid\/remitgrid-/g)).toHaveLength(3);
  });
});
