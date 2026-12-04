import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>
      <section className="hero">
        <p className="eyebrow">Штаб МСО МГУ · профильный IT-отряд</p>
        <h1>
          BackSpace<span className="dot">.</span>
        </h1>
        <p className="lead">
          Отряд, где студенты делают настоящий продукт: сайт, сервисы и ботов для отряда и его
          кандидатов. Без «учебных задач ради галочки» — всё, что мы соберём, будет работать.
        </p>
        <div className="actions">
          <Link className="button" to="/join">
            Подать заявку
          </Link>
          <Link className="button button-ghost" to="/candidates">
            Как это устроено
          </Link>
        </div>
      </section>

      <section className="section">
        <h2>Что мы делаем</h2>
        <div className="cards">
          <article className="card">
            <h3>Продукт</h3>
            <p>
              Сайт отряда: лендинг, страница кандидатов, форма заявки, интеграции с почтой и
              трекером задач. Всё по-взрослому: репозитории, код-ревью, релизы.
            </p>
          </article>
          <article className="card">
            <h3>Команда</h3>
            <p>
              Три направления — веб, бэкенд, интеграции. В каждом лид и четыре кандидата. Работаем
              спринтами по две недели, как в обычной продуктовой команде.
            </p>
          </article>
          <article className="card">
            <h3>Космос</h3>
            <p>
              Мы про космос внутри: любопытство, дисциплина и желание разобраться. Логотип — ГЗ МГУ
              в чёрной дыре, девиз — «Помни о космосе внутри себя».
            </p>
          </article>
        </div>
      </section>

      <section className="section">
        <h2>Кому подойдёт</h2>
        <p className="lead">
          Первокурснику без опыта — да. Второкурснику, который что-то пробовал — да. Человеку,
          который хочет понять, как выглядит работа в команде до первой стажировки — тоже да.
        </p>
      </section>
    </>
  );
}
