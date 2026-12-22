// @vitest-environment jsdom
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AppointmentFlow } from "@/components/forms/AppointmentFlow";
import { EnquiryForm, validateEnquiry } from "@/components/forms/EnquiryForm";
import { answerFaq, FaqClient } from "@/components/pages/Faq";
import { Accordion } from "@/components/ui/Accordion";

(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
vi.mock("next/navigation", () => ({ useSearchParams: () => new URLSearchParams(), useRouter: () => ({ push: vi.fn() }), usePathname: () => "/" }));

let host: HTMLDivElement; let root: Root;
beforeEach(() => { host = document.createElement("div"); document.body.appendChild(host); root = createRoot(host); });
afterEach(() => { act(() => root.unmount()); host.remove(); });

const render = (el: React.ReactElement) => act(() => { root.render(el); });
const click = (el: Element | null) => { if (!el) throw new Error("element not found"); act(() => { (el as HTMLElement).click(); }); };
const byText = (sel: string, text: string) => Array.from(host.querySelectorAll(sel)).find((e) => e.textContent?.includes(text)) ?? null;
function type(input: HTMLInputElement | HTMLTextAreaElement, value: string) {
  const proto = input instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
  act(() => { Object.getOwnPropertyDescriptor(proto, "value")!.set!.call(input, value); input.dispatchEvent(new Event("input", { bubbles: true })); });
}
const radio = (label: string) => click(Array.from(host.querySelectorAll("label")).find((l) => l.textContent?.includes(label))!.querySelector("input"));

describe("AppointmentFlow", () => {
  it("blocks progress with an accessible error, then completes all six steps and is transparent about not sending", () => {
    render(<AppointmentFlow />);
    click(byText("button", "Continue"));
    expect(host.querySelector('[role="alert"]')?.textContent).toMatch(/Choose a service/);

    radio("Cardiology"); click(byText("button", "Continue"));
    expect(host.querySelector("h2")?.textContent).toMatch(/Choose a professional/);
    click(byText("button", "Continue")); // "No preference" is the default
    radio("In person"); click(byText("button", "Continue"));
    expect(host.querySelectorAll('input[type="radio"]').length).toBeGreaterThanOrEqual(20); // 14 dates + 6 times

    click(byText("button", "Continue"));
    expect(host.textContent).toMatch(/Choose a preferred date/);
    radio(host.querySelectorAll("label")[0].textContent!.trim().slice(0, 3)); // first date button
    radio("10:30"); click(byText("button", "Continue"));

    const [name, contact] = Array.from(host.querySelectorAll("input")) as HTMLInputElement[];
    type(name, "Ada Okafor"); type(contact, "bad");
    click(byText("button", "Continue"));
    expect(host.textContent).toMatch(/valid email address or phone/);
    type(contact, "ada@example.com"); click(byText("button", "Continue"));

    expect(host.querySelector("h2")?.textContent).toMatch(/Review/);
    click(byText("button", "Create request summary"));
    expect(host.textContent).toMatch(/confirm that you understand/);
    click(host.querySelector('input[type="checkbox"]')); click(byText("button", "Create request summary"));
    expect(host.textContent).toMatch(/not sent and no appointment has been booked/);
    expect(host.textContent).not.toContain("ada@example.com"); // contact details are not echoed in the final summary
  });

  it("offers no unverified clinician profiles", () => {
    render(<AppointmentFlow initialService="paediatrics" />);
    click(byText("button", "Continue"));
    expect(host.textContent).toContain("No preference");
    expect(host.textContent).not.toContain("Dr. Tunde Balogun");
  });
});

describe("Enquiry form", () => {
  it("validates fields", () => {
    expect(Object.keys(validateEnquiry({ name: "", contact: "", message: "", ack: false })).sort()).toEqual(["ack", "contact", "message", "name"]);
    expect(validateEnquiry({ name: "Ada", contact: "ada@example.com", message: "A question about plans.", ack: true })).toEqual({});
  });
  it("shows a not-sent state after a valid submit", () => {
    render(<EnquiryForm kind="hmo" />);
    const [name, contact] = Array.from(host.querySelectorAll("input")) as HTMLInputElement[];
    type(name, "Ada"); type(contact, "ada@example.com");
    type(host.querySelector("textarea")!, "How could cover work with a provider?");
    click(host.querySelector('input[type="checkbox"]'));
    act(() => { host.querySelector("form")!.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true })); });
    expect(host.textContent).toMatch(/Nothing was sent/);
  });
});

describe("FAQ assistant safety", () => {
  it("refuses health questions and never returns FAQ answers for them", () => {
    for (const q of ["I have chest pain, what should I do?", "What dose of medicine should I take?", "Can you diagnose my rash?"]) {
      expect(answerFaq(q)).toEqual({ kind: "health", faqs: [] });
    }
  });
  it("answers site questions from the FAQ", () => {
    const r = answerFaq("How do I plan a consultation?");
    expect(r.kind).toBe("match");
    expect(r.faqs[0].id).toBe("f1");
    expect(answerFaq("zzzz qqqq").kind).toBe("none");
  });
  it("renders the assistant refusal in the UI", () => {
    render(<FaqClient />);
    const input = host.querySelector<HTMLInputElement>("#asst-q")!;
    type(input, "I have a fever");
    act(() => { host.querySelector("form")!.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true })); });
    expect(host.textContent).toMatch(/can.t help with health questions/);
  });
});

describe("Accordion", () => {
  it("toggles aria-expanded and region visibility", () => {
    render(<Accordion items={[{ id: "a", title: "Q1", content: "A1" }, { id: "b", title: "Q2", content: "A2" }]} />);
    const btns = host.querySelectorAll("button");
    expect(btns[0].getAttribute("aria-expanded")).toBe("false");
    click(btns[0]);
    expect(btns[0].getAttribute("aria-expanded")).toBe("true");
    expect((host.querySelector('[role="region"]') as HTMLElement).hidden).toBe(false);
    click(btns[1]);
    expect(btns[0].getAttribute("aria-expanded")).toBe("false");
  });
});

