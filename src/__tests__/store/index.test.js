import store from "../../store/index";

describe("Redux store", () => {
  it("should have the correct initial state structure", () => {
    const state = store.getState();
    expect(state).toHaveProperty("auth");
    expect(state).toHaveProperty("registration");
    expect(state).toHaveProperty("trainings");
  });

  it("should have auth slice with correct initial values", () => {
    const state = store.getState();
    expect(state.auth.loading).toBe(false);
    expect(state.auth.error).toBeNull();
  });

  it("should have registration slice with student and trainer", () => {
    const state = store.getState();
    expect(state.registration.student).toBeDefined();
    expect(state.registration.trainer).toBeDefined();
  });
});
