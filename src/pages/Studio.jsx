import Sequencer from '../features/sequencer/Sequencer'

export default function Studio() {
  return (
    <section className="section">
      <h1>Студия</h1>
      <p className="lead">
        Один такт из шестнадцати шагов. Включайте и выключайте ячейки, меняйте темп и слушайте, как
        меняется характер ритма.
      </p>
      <Sequencer />
      <p className="hint">
        Совет: оставьте кик на долях (шаги 1, 5, 9, 13), а хэты поставьте между ними. Получится хаус.
      </p>
    </section>
  )
}
