import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders the app shell", () => {
  render(<App />);
  // Basic smoke test: the profile card title should exist.
  const title = screen.getByText(/Code Craft Studio Labs/i);
  expect(title).toBeInTheDocument();
});
