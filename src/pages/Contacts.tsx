export default function Contacts() {
  return (
    <section className="section">
      <p className="eyebrow">Контакты</p>
      <h1>Написать нам</h1>
      <p className="lead">
        Вопросы по набору, проекту или сотрудничеству — пишите комсоставу. Отвечаем в течение пары
        дней.
      </p>
      <div className="cards">
        <article className="card">
          <h3>Почта</h3>
          <p>
            <a href="mailto:noreply@backspace-msu.ru">noreply@backspace-msu.ru</a>
          </p>
          <p className="muted">Сюда же приходят письма после заявки.</p>
        </article>
        <article className="card">
          <h3>ВКонтакте</h3>
          <p className="muted">
            Сообщество отряда — ссылку опубликуем вместе с запуском сайта (владелец: добавить в
            контент-план).
          </p>
        </article>
        <article className="card">
          <h3>Где мы</h3>
          <p>Москва, МГУ. Штаб МСО МГУ.</p>
          <p className="muted">Помни о космосе внутри себя.</p>
        </article>
      </div>
    </section>
  );
}
