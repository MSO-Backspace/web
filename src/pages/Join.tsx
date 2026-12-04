import { JoinForm } from "../components/JoinForm";

export default function Join() {
  return (
    <section className="section section-narrow">
      <p className="eyebrow">Заявка в BackSpace</p>
      <h1>Давай сделаем сайт отряда</h1>
      <p className="lead">
        Заполни форму — мы ответим на почту, позовём в чат команды и пришлём приглашение в трекер.
        Опыт не обязателен: важен интерес и два-три часа в неделю.
      </p>
      <JoinForm />
    </section>
  );
}
