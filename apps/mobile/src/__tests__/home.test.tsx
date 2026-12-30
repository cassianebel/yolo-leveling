import { describe, expect, it } from "@jest/globals";
import { render, screen } from "@testing-library/react-native";

import HomeScreen from "@/app/index";

describe("Home screen", () => {
  it("displays the app title", async () => {
    await render(<HomeScreen />);

    expect(screen.getByText("YOLO Leveling")).toBeOnTheScreen();
  });
});
