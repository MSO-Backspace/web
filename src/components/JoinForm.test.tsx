import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { JoinForm } from "./JoinForm";

const submitApplication = vi.fn();

vi.mock("../api/client", () => ({
  submitApplication: (...args: unknown[]) => submitApplication(...args),
}));

function fillValidForm() {
  fireEvent.change(screen.getByLabelText("Имя и фамилия"), {
    target: { value: "Иван Иванов" },
  });
  fireEvent.change(screen.getByLabelText("Почта"), {
    target: { value: "ivan@example.com" },
  });
  fireEvent.change(screen.getByLabelText("Зачем тебе BackSpace"), {
    target: { value: "Хочу делать сайты и научиться работать в команде как в настоящей компании." },
  });
  fireEvent.click(screen.getByRole("checkbox"));
}

function submit() {
  fireEvent.click(screen.getByRole("button", { name: "Отправить заявку" }));
}

describe("JoinForm", () => {
  beforeEach(() => {
    submitApplication.mockReset();
  });

  it("показывает ошибки валидации без отправки", async () => {
    render(<JoinForm />);
    submit();
    expect(await screen.findByText("Напишите имя и фамилию")).toBeInTheDocument();
    expect(screen.getByText("Проверьте почту")).toBeInTheDocument();
    expect(submitApplication).not.toHaveBeenCalled();
  });

  it("отправляет валидную заявку и показывает успех", async () => {
    submitApplication.mockResolvedValue({ ok: true, application: { id: "abc-123" } });
    render(<JoinForm />);
    fillValidForm();
    submit();
    await waitFor(() => expect(submitApplication).toHaveBeenCalledTimes(1));
    expect(await screen.findByText("Заявка ушла")).toBeInTheDocument();
    const [payload] = submitApplication.mock.calls[0];
    expect(payload.email).toBe("ivan@example.com");
    expect(payload.course).toBe(1);
    expect(payload.consent).toBe(true);
  });

  it("разбирает ошибки полей от API", async () => {
    submitApplication.mockResolvedValue({
      ok: false,
      status: 422,
      problem: {
        title: "Некорректные данные",
        errors: [{ field: "email", message: "Почта уже занята" }],
      },
    });
    render(<JoinForm />);
    fillValidForm();
    submit();
    expect(await screen.findByText("Почта уже занята")).toBeInTheDocument();
  });
});
