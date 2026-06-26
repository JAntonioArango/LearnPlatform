import reducer, { setFilters, clearFilters } from "../../store/trainingsSlice";

describe("trainingsSlice", () => {
  const initialState = {
    trainerName: "",
    specialization: "",
    fromDate: "2026-06-23",
    toDate: "2026-06-23",
  };

  it("should return the initial state", () => {
    expect(reducer(undefined, { type: "unknown" })).toEqual(initialState);
  });

  it("should handle setFilters", () => {
    const payload = { trainerName: "John", specialization: "Yoga" };
    const state = reducer(initialState, setFilters(payload));
    expect(state.trainerName).toBe("John");
    expect(state.specialization).toBe("Yoga");
    expect(state.fromDate).toBe("2026-06-23");
  });

  it("should handle clearFilters", () => {
    const modifiedState = {
      trainerName: "John",
      specialization: "Yoga",
      fromDate: "2026-01-01",
      toDate: "2026-12-31",
    };
    const state = reducer(modifiedState, clearFilters());
    expect(state).toEqual(initialState);
  });
});
