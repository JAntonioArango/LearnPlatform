import reducer, {
  setStudentData,
  clearStudent,
  setTrainerData,
  clearTrainer,
} from "../../store/registrationSlice";

describe("registrationSlice", () => {
  const initialState = {
    student: {
      firstName: "",
      lastName: "",
      email: "",
      dateOfBirth: null,
      address: "",
    },
    trainer: {
      firstName: "",
      lastName: "",
      email: "",
      specialization: "",
    },
  };

  it("should return the initial state", () => {
    expect(reducer(undefined, { type: "unknown" })).toEqual(initialState);
  });

  it("should handle setStudentData", () => {
    const payload = { firstName: "John", lastName: "Doe" };
    const state = reducer(initialState, setStudentData(payload));
    expect(state.student.firstName).toBe("John");
    expect(state.student.lastName).toBe("Doe");
    expect(state.student.email).toBe("");
  });

  it("should handle clearStudent", () => {
    const modifiedState = {
      ...initialState,
      student: { firstName: "John", lastName: "Doe", email: "j@d.com", dateOfBirth: null, address: "123 St" },
    };
    const state = reducer(modifiedState, clearStudent());
    expect(state.student).toEqual(initialState.student);
  });

  it("should handle setTrainerData", () => {
    const payload = { firstName: "Jane", specialization: "Math" };
    const state = reducer(initialState, setTrainerData(payload));
    expect(state.trainer.firstName).toBe("Jane");
    expect(state.trainer.specialization).toBe("Math");
  });

  it("should handle clearTrainer", () => {
    const modifiedState = {
      ...initialState,
      trainer: { firstName: "Jane", lastName: "Smith", email: "j@s.com", specialization: "Science" },
    };
    const state = reducer(modifiedState, clearTrainer());
    expect(state.trainer).toEqual(initialState.trainer);
  });
});
