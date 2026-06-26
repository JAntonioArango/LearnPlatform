import reducer, { logout, clearError, loginUser, registerUser, changePassword, updateProfile, deleteAccount } from "../../store/authSlice";

describe("authSlice", () => {
  const initialState = {
    token: null,
    isLoggedIn: false,
    loading: false,
    error: null,
    profile: {
      username: "",
      email: "",
      lastName: "",
      dateOfBirth: "",
      address: "",
      active: true,
    },
  };

  it("should return the initial state", () => {
    const state = reducer(undefined, { type: "unknown" });
    expect(state.token).toBeNull();
    expect(state.isLoggedIn).toBe(false);
    expect(state.loading).toBe(false);
    expect(state.error).toBeNull();
  });

  it("should handle logout", () => {
    const loggedInState = {
      ...initialState,
      token: "abc123",
      isLoggedIn: true,
      profile: { username: "testuser", email: "test@test.com", lastName: "Test", dateOfBirth: "", address: "", active: true },
    };
    const state = reducer(loggedInState, logout());
    expect(state.isLoggedIn).toBe(false);
    expect(state.token).toBeNull();
    expect(state.error).toBeNull();
  });

  it("should handle clearError", () => {
    const errorState = {
      ...initialState,
      error: "Something went wrong",
    };
    const state = reducer(errorState, clearError());
    expect(state.error).toBeNull();
  });

  // Extra reducers - loginUser
  it("should set loading on loginUser.pending", () => {
    const state = reducer(initialState, { type: loginUser.pending.type });
    expect(state.loading).toBe(true);
    expect(state.error).toBeNull();
  });

  it("should set token and profile on loginUser.fulfilled", () => {
    const payload = { token: "xyz", user: { username: "john", email: "j@j.com" } };
    const state = reducer(initialState, { type: loginUser.fulfilled.type, payload });
    expect(state.loading).toBe(false);
    expect(state.isLoggedIn).toBe(true);
    expect(state.token).toBe("xyz");
    expect(state.profile.username).toBe("john");
  });

  it("should set error on loginUser.rejected", () => {
    const state = reducer(initialState, { type: loginUser.rejected.type, payload: "Bad credentials" });
    expect(state.loading).toBe(false);
    expect(state.error).toBe("Bad credentials");
  });

  // Extra reducers - registerUser
  it("should set loading on registerUser.pending", () => {
    const state = reducer(initialState, { type: registerUser.pending.type });
    expect(state.loading).toBe(true);
    expect(state.error).toBeNull();
  });

  it("should clear loading on registerUser.fulfilled", () => {
    const loadingState = { ...initialState, loading: true };
    const state = reducer(loadingState, { type: registerUser.fulfilled.type });
    expect(state.loading).toBe(false);
  });

  it("should set error on registerUser.rejected", () => {
    const state = reducer(initialState, { type: registerUser.rejected.type, payload: "User exists" });
    expect(state.loading).toBe(false);
    expect(state.error).toBe("User exists");
  });

  // Extra reducers - changePassword
  it("should set loading on changePassword.pending", () => {
    const state = reducer(initialState, { type: changePassword.pending.type });
    expect(state.loading).toBe(true);
  });

  it("should clear loading on changePassword.fulfilled", () => {
    const loadingState = { ...initialState, loading: true };
    const state = reducer(loadingState, { type: changePassword.fulfilled.type });
    expect(state.loading).toBe(false);
  });

  it("should set error on changePassword.rejected", () => {
    const state = reducer(initialState, { type: changePassword.rejected.type, payload: "Wrong password" });
    expect(state.error).toBe("Wrong password");
  });

  // Extra reducers - updateProfile
  it("should set loading on updateProfile.pending", () => {
    const state = reducer(initialState, { type: updateProfile.pending.type });
    expect(state.loading).toBe(true);
  });

  it("should update profile on updateProfile.fulfilled", () => {
    const payload = { user: { username: "john", email: "new@j.com", lastName: "Doe", dateOfBirth: "", address: "", active: true } };
    const state = reducer(initialState, { type: updateProfile.fulfilled.type, payload });
    expect(state.loading).toBe(false);
    expect(state.profile.email).toBe("new@j.com");
  });

  it("should set error on updateProfile.rejected", () => {
    const state = reducer(initialState, { type: updateProfile.rejected.type, payload: "Update failed" });
    expect(state.error).toBe("Update failed");
  });

  // Extra reducers - deleteAccount
  it("should set loading on deleteAccount.pending", () => {
    const state = reducer(initialState, { type: deleteAccount.pending.type });
    expect(state.loading).toBe(true);
  });

  it("should clear auth data on deleteAccount.fulfilled", () => {
    const loggedInState = { ...initialState, token: "abc", isLoggedIn: true };
    const state = reducer(loggedInState, { type: deleteAccount.fulfilled.type });
    expect(state.loading).toBe(false);
    expect(state.isLoggedIn).toBe(false);
    expect(state.token).toBeNull();
  });

  it("should set error on deleteAccount.rejected", () => {
    const state = reducer(initialState, { type: deleteAccount.rejected.type, payload: "Delete failed" });
    expect(state.error).toBe("Delete failed");
  });
});
