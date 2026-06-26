import * as authService from "../../services/authService";

describe("authService", () => {
  beforeEach(() => {
    global.fetch = jest.fn();
    localStorage.clear();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe("register", () => {
    it("should call fetch with correct URL and method", async () => {
      global.fetch.mockResolvedValue({
        ok: true,
        headers: { get: () => "application/json" },
        json: () => Promise.resolve({ user: { username: "test" } }),
      });

      const result = await authService.register({ username: "test", password: "123" });
      expect(global.fetch).toHaveBeenCalledWith("/api/users", expect.objectContaining({
        method: "POST",
      }));
      expect(result.user.username).toBe("test");
    });

    it("should throw error on non-ok response", async () => {
      global.fetch.mockResolvedValue({
        ok: false,
        status: 400,
        headers: { get: () => "application/json" },
        json: () => Promise.resolve({ message: "User already exists" }),
      });

      await expect(authService.register({ username: "test" })).rejects.toThrow("User already exists");
    });
  });

  describe("login", () => {
    it("should call fetch with correct URL and method", async () => {
      global.fetch.mockResolvedValue({
        ok: true,
        headers: { get: () => "application/json" },
        json: () => Promise.resolve({ token: "abc123", user: {} }),
      });

      const result = await authService.login({ username: "test", password: "pass" });
      expect(global.fetch).toHaveBeenCalledWith("/api/login", expect.objectContaining({
        method: "POST",
      }));
      expect(result.token).toBe("abc123");
    });

    it("should throw on non-JSON response", async () => {
      global.fetch.mockResolvedValue({
        ok: true,
        status: 500,
        headers: { get: () => "text/html" },
      });

      await expect(authService.login({ username: "test", password: "pass" })).rejects.toThrow(
        /non-JSON response/
      );
    });
  });

  describe("changePassword", () => {
    it("should call fetch with auth headers", async () => {
      localStorage.setItem("token", "mytoken");
      global.fetch.mockResolvedValue({
        ok: true,
        headers: { get: () => "application/json" },
        json: () => Promise.resolve({ message: "Password changed" }),
      });

      await authService.changePassword("user1", { currentPassword: "old", newPassword: "new" });
      expect(global.fetch).toHaveBeenCalledWith(
        "/api/users/user1/password",
        expect.objectContaining({
          method: "PUT",
          headers: expect.objectContaining({ Authorization: "Bearer mytoken" }),
        })
      );
    });
  });

  describe("updateProfile", () => {
    it("should call fetch with correct endpoint", async () => {
      localStorage.setItem("token", "mytoken");
      global.fetch.mockResolvedValue({
        ok: true,
        headers: { get: () => "application/json" },
        json: () => Promise.resolve({ user: { username: "user1" } }),
      });

      const result = await authService.updateProfile("user1", { email: "new@test.com" });
      expect(global.fetch).toHaveBeenCalledWith(
        "/api/users/user1",
        expect.objectContaining({ method: "PUT" })
      );
      expect(result.user.username).toBe("user1");
    });
  });

  describe("deleteAccount", () => {
    it("should call fetch with DELETE method", async () => {
      localStorage.setItem("token", "mytoken");
      global.fetch.mockResolvedValue({
        ok: true,
        headers: { get: () => "application/json" },
        json: () => Promise.resolve({ message: "Deleted" }),
      });

      const result = await authService.deleteAccount("user1");
      expect(global.fetch).toHaveBeenCalledWith(
        "/api/users/user1",
        expect.objectContaining({ method: "DELETE" })
      );
      expect(result.message).toBe("Deleted");
    });
  });
});
