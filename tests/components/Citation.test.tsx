import { render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Citation } from "@/components/content/Citation";

describe("Citation", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("verifies DOIs against CrossRef", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        message: {
          title: ["Verified quantum biology paper"],
          abstract: "<jats:p>Short abstract.</jats:p>"
        }
      })
    });
    vi.stubGlobal("fetch", fetchMock);

    render(<Citation doi="10.1234/example.doi" label="reference" />);

    await waitFor(() => {
      expect(screen.getByText("Verified quantum biology paper")).toBeInTheDocument();
    });

    expect(fetchMock).toHaveBeenCalledWith("https://api.crossref.org/works/10.1234%2Fexample.doi", {
      headers: { Accept: "application/json" }
    });
    expect(screen.getByText("Short abstract.")).toBeInTheDocument();
  });
});
