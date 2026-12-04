import { useState, type FormEvent } from "react";
import { submitApplication, type Problem } from "../api/client";
import { joinSchema, toPayload, type JoinFormValues } from "./joinSchema";
import { Turnstile } from "./Turnstile";

const directions = [
  { value: "web", label: "Веб-разработка" },
  { value: "api", label: "Бэкенд" },
  { value: "notify", label: "Интеграции и боты" },
  { value: "design", label: "Дизайн" },
  { value: "media", label: "Медиа и контент" },
  { value: "other", label: "Пока не решил(а)" },
] as const;

const initial: JoinFormValues = {
  full_name: "",
  email: "",
  phone: "",
  telegram: "",
  faculty: "",
  course: "1",
  direction: "web",
  motivation: "",
  consent: false,
};

type Errors = Partial<Record<keyof JoinFormValues | "form", string>>;

export function JoinForm() {
  const [values, setValues] = useState<JoinFormValues>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [turnstileToken, setTurnstileToken] = useState("");
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);

  const set = <K extends keyof JoinFormValues>(key: K, value: JoinFormValues[K]) => {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined, form: undefined }));
  };

  const applyProblem = (problem: Problem | null) => {
    const mapped: Errors = {};
    for (const error of problem?.errors ?? []) {
      const field = error.field;
      if (field === "body") mapped.form = error.message;
      else if (field in initial) mapped[field as keyof JoinFormValues] = error.message;
    }
    if (!Object.keys(mapped).length) {
      mapped.form = problem?.detail ?? "Не получилось отправить заявку. Попробуйте ещё раз.";
    }
    setErrors(mapped);
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsed = joinSchema.safeParse(values);
    if (!parsed.success) {
      const mapped: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof JoinFormValues;
        if (!mapped[key]) mapped[key] = issue.message;
      }
      setErrors(mapped);
      return;
    }
    setSending(true);
    try {
      const result = await submitApplication(toPayload(parsed.data, turnstileToken));
      if (result.ok) {
        setDone(true);
      } else {
        applyProblem(result.problem);
      }
    } finally {
      setSending(false);
    }
  };

  if (done) {
    return (
      <section className="card success" role="status">
        <h2>Заявка ушла</h2>
        <p>
          Мы ответили на почту, которую ты указал(а). Дальше — приглашение в команду и первый
          созвон.
        </p>
      </section>
    );
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <div className="grid-2">
        <label className="field">
          <span>Имя и фамилия</span>
          <input
            name="full_name"
            value={values.full_name}
            onChange={(e) => set("full_name", e.target.value)}
            autoComplete="name"
            aria-invalid={Boolean(errors.full_name)}
          />
          {errors.full_name && <em className="error">{errors.full_name}</em>}
        </label>

        <label className="field">
          <span>Почта</span>
          <input
            name="email"
            type="email"
            value={values.email}
            onChange={(e) => set("email", e.target.value)}
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && <em className="error">{errors.email}</em>}
        </label>

        <label className="field">
          <span>Телефон (необязательно)</span>
          <input
            name="phone"
            type="tel"
            value={values.phone}
            onChange={(e) => set("phone", e.target.value)}
            autoComplete="tel"
            aria-invalid={Boolean(errors.phone)}
          />
          {errors.phone && <em className="error">{errors.phone}</em>}
        </label>

        <label className="field">
          <span>Телеграм (необязательно)</span>
          <input
            name="telegram"
            value={values.telegram}
            onChange={(e) => set("telegram", e.target.value)}
            placeholder="@nickname"
            aria-invalid={Boolean(errors.telegram)}
          />
          {errors.telegram && <em className="error">{errors.telegram}</em>}
        </label>

        <label className="field">
          <span>Факультет</span>
          <input
            name="faculty"
            value={values.faculty}
            onChange={(e) => set("faculty", e.target.value)}
          />
        </label>

        <label className="field">
          <span>Курс</span>
          <select name="course" value={values.course} onChange={(e) => set("course", e.target.value as JoinFormValues["course"])}>
            {[1, 2, 3, 4, 5, 6].map((course) => (
              <option key={course} value={String(course)}>
                {course}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="field">
        <span>Направление</span>
        <select
          name="direction"
          value={values.direction}
          onChange={(e) => set("direction", e.target.value as JoinFormValues["direction"])}
        >
          {directions.map((direction) => (
            <option key={direction.value} value={direction.value}>
              {direction.label}
            </option>
          ))}
        </select>
      </label>

      <label className="field">
        <span>Зачем тебе BackSpace</span>
        <textarea
          name="motivation"
          rows={5}
          value={values.motivation}
          onChange={(e) => set("motivation", e.target.value)}
          aria-invalid={Boolean(errors.motivation)}
          aria-label="Зачем тебе BackSpace"
        />
        <small className="muted">
          {values.motivation.trim().length}/50 минимум. Можно без опыта — главное, чтобы было интересно.
        </small>
        {errors.motivation && <em className="error">{errors.motivation}</em>}
      </label>

      <label className="checkbox">
        <input
          type="checkbox"
          checked={values.consent}
          onChange={(e) => set("consent", e.target.checked as true)}
        />
        <span>
          Согласен(на) на обработку персональных данных для ответа на заявку и приглашения в
          команду.
        </span>
      </label>
      {errors.consent && <em className="error">{errors.consent}</em>}

      <input
        className="honeypot"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        onChange={() => undefined}
      />

      <Turnstile onToken={setTurnstileToken} />

      {errors.form && (
        <p className="alert" role="alert">
          {errors.form}
        </p>
      )}

      <button className="button" type="submit" disabled={sending}>
        {sending ? "Отправляем…" : "Отправить заявку"}
      </button>
    </form>
  );
}
