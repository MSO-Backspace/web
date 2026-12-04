import { Link } from "react-router-dom";

const steps = [
  {
    title: "ШМП",
    text: "Школа Молодого Профессионала штаба: базовые знания об отрядах и движении. Обязательна, чтобы стать бойцом.",
  },
  {
    title: "Целина",
    text: "Летняя работа в отряде. Наш профиль — IT: собираем и поддерживаем цифровые продукты.",
  },
  {
    title: "Бойцовка",
    text: "После целины — посвящение в бойцы BackSpace. Дальше можно вести направления и учить следующих.",
  },
];

export default function Candidates() {
  return (
    <>
      <section className="section">
        <p className="eyebrow">Кандидатам</p>
        <h1>Как попасть в отряд</h1>
        <p className="lead">
          Мы набираем кандидатов на учебный проект: каждый делает реальные задачи вместе с лидом,
          проходит код-ревью и защищает свою работу на демо.
        </p>
        <div className="actions">
          <Link className="button" to="/join">
            Заполнить заявку
          </Link>
        </div>
      </section>

      <section className="section">
        <h2>Три шага</h2>
        <div className="cards">
          {steps.map((step, index) => (
            <article className="card" key={step.title}>
              <span className="step">0{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Что будет на проекте</h2>
        <ul className="checklist">
          <li>Git, ветки, пул-реквесты и код-ревью — с первого цикла.</li>
          <li>Задачи в трекере, оценки и дедлайны, как в коммерческой команде.</li>
          <li>Демо каждые две недели и ретро в конце цикла.</li>
          <li>Наставник-лид на четыре кандидата: не бросаем один на один с задачей.</li>
        </ul>
      </section>

      <section className="section">
        <h2>Честно</h2>
        <p className="lead">
          Это не курс и не стажировка с зарплатой. Это отряд: время, репутация и опыт, который
          переносится в резюме. Если хочешь просто посмотреть — приходи на созвон, заявка ничего не
          обязывает.
        </p>
      </section>
    </>
  );
}
