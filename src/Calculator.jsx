import { addAndFocus, advanceField, euroFormatter, moveTo } from './lib/ledger'
import { useCalculatorStats } from './lib/useCalculatorStats'
import { guides } from './guides'
import { dinnerItems, friends } from './restaurantBill'
import { useState } from 'react'
import { ArrowRight, Plus, X, Copy, Share2 } from 'lucide-react'
import { useLang } from './LanguageContext'
import { allocate, cents, settle } from './settle'

function sample(kind, empty = false) {
  if (!empty && kind === 'restaurant')
    return { people: [null, ...friends], items: dinnerItems(), tip: '10' }
  if (!empty && guides[kind])
    return { people: guides[kind].people, items: guides[kind].items, tip: '0' }
  const people = empty ? ['', ''] : kind === 'paare' ? ['Lou', 'Alex'] : ['Liv', 'Ben', 'Ada']
  const all = people.map((_, i) => i)
  const rows = empty
    ? [[['', ''], '', 0]]
    : {
        'splitwise-alternative': [
          [['Abendessen', 'Dinner'], '72', 0],
          [['Taxi', 'Taxi'], '18', 1, [1, 2]],
        ],
        'tricount-alternative': [
          [['Unterkunft', 'Accommodation'], '150', 0],
          [['Bus', 'Bus'], '24', 1, [1, 2]],
          [['Einkauf', 'Groceries'], '36', 2],
        ],
        paare: [
          [['Einkauf', 'Groceries'], '57.60', 0],
          [['Abendessen', 'Dinner'], '34', 1],
        ],
        wg: [
          [['Strom', 'Electricity'], '93', 1],
          [['Waschmittel', 'Detergent'], '12', 2],
          [['Kaffee', 'Coffee'], '18', 0, [0, 2]],
        ],
      }[kind] || [
        [['Bootstour', 'Boat trip'], '120', 0],
        [['Abendessen', 'Dinner'], '60', 1],
        [['Taxi', 'Taxi'], '30', 2],
      ]
  return {
    people,
    items: rows.map(([title, amount, payer, members = all]) => ({ title, amount, payer, members })),
    tip: '0',
    rooms: empty ? ['', ''] : ['14', '18', '22'],
    rent: empty ? '' : '1480',
    utilities: empty ? '' : '210',
    common: empty ? '' : '20',
  }
}
export function Share({ text, de, onShare }) {
  const [status, set] = useState('')
  async function send(copy) {
    try {
      if (!copy && navigator.share) {
        await navigator.share({ text })
        return
      }
      await navigator.clipboard.writeText(text)
      set(de ? 'Kopiert' : 'Copied')
    } catch (e) {
      if (e.name !== 'AbortError') set('manual')
    }
  }
  return (
    <div className="export" onClickCapture={e => { if (e.target.closest('button,a')) onShare() }}>
      <button onClick={() => send(true)}>
        <Copy size={17} />
        {de ? 'Kopieren' : 'Copy'}
      </button>
      <button onClick={() => send(false)}>
        <Share2 size={17} />
        {de ? 'Teilen' : 'Share'}
      </button>
      <a href={'https://wa.me/?text=' + encodeURIComponent(text)} target="_blank" rel="noreferrer">
        WhatsApp ↗
      </a>
      {status === 'manual' ? (
        <textarea
          readOnly
          aria-label={de ? 'Abrechnung' : 'Settlement'}
          value={text}
          onFocus={(e) => e.target.select()}
        />
      ) : (
        <span role="status">{status}</span>
      )}
    </div>
  )
}
export function Calculator({ kind }) {
  const de = useLang().lang === 'de',
    t = (a, b) => (de ? a : b)
  const rentMode = kind === 'miete',
    food = kind === 'restaurant'
  const [state, set] = useState(() => sample(kind))
  const { people, items, tip, rent, rooms = [], utilities, common } = state
  const patch = (changes) => set({ ...state, ...changes })
  const change = (i, data) =>
    patch({ items: items.map((item, k) => (k === i ? { ...item, ...data } : item)) })
  const euro = euroFormatter(de)
  // Only the untouched example name follows the selected language.
  const displayName = (p) => p ?? t('Du', 'You')
  const names = people.map((p, i) => displayName(p).trim() || t('Person ', 'Person ') + (i + 1))
  const duplicate = new Set(names.map((n) => n.toLowerCase())).size !== names.length
  function add() {
    const peopleNext = [...people, '']
    patch({
      people: peopleNext,
      rooms: [...rooms, ''],
      items: items.map((o) =>
        o.members.length === people.length ? { ...o, members: [...o.members, people.length] } : o,
      ),
    })
  }
  function remove(i) {
    const shift = (n) => (n > i ? n - 1 : n)
    patch({
      people: people.filter((_, k) => k !== i),
      rooms: rooms.filter((_, k) => k !== i),
      items: items.map((o) => ({
        ...o,
        payer: o.payer === i ? -1 : shift(o.payer),
        members: o.members.filter((n) => n !== i).map(shift),
      })),
    })
  }
  const field = (title, value, fn, unit = '€') => (
    <label>
      {title}
      <span className="num">
        <input
          inputMode="decimal"
          enterKeyHint="next"
          maxLength={9}
          value={value}
          onChange={(e) => fn(e.target.value)}
        />
        {unit}
      </span>
    </label>
  )
  const count = people.length
  let result
  if (rentMode) {
    const base = cents(rent),
      fees = cents(utilities),
      area = cents(common),
      weights = rooms.map((r) => cents(r) * count + area)
    if (
      base > 0 &&
      fees >= 0 &&
      area >= 0 &&
      rooms.every((x) => cents(x) > 0 && cents(x) <= 100000) &&
      area <= 100000
    ) {
      const extra = allocate(
        fees,
        rooms.map(() => 1),
      )
      result = { total: base + fees, costs: allocate(base, weights).map((v, i) => v + extra[i]) }
    }
  } else result = settle(count, items, tip)
  if (duplicate) result = null
  const transfers =
    result?.transfers?.map(
      ({ to, from, amount }) => names[from] + ' → ' + names[to] + ' · ' + euro(amount),
    ) || []
  const stats = useCalculatorStats(kind, de ? 'de' : 'en', state, Boolean(result))
  const summary =
    result &&
    [
      'Equa · ' + euro(result.total),
      ...names.map((n, i) => n + ' · ' + euro(result.costs[i])),
      ...(rentMode
        ? []
        : [
            t('Ausgleich', 'Settlement'),
            ...(transfers.length ? transfers : [t('Alles ausgeglichen', 'All settled')]),
          ]),
    ].join('\n')
  return (
    <section className="calc" id="tool">
      <div
        className="ledger"
        tabIndex={-1}
        onKeyDown={advanceField}
        onChangeCapture={e => {
          if (e.target.matches('select, input[inputmode]')) stats.edit()
        }}
        onClickCapture={e => {
          if (e.target.closest('button.reset')) stats.reset()
          else if (e.target.closest('button[aria-pressed]')) stats.edit()
        }}
      >
        <div className="line">
          <h2>{t('Eure Gruppe', 'Your group')}</h2>
          <button className="ledger-jump" onClick={e => moveTo(e, '.bill')}>
            {t('Ergebnis', 'Result')} ↓
          </button>
          <button className="reset" onClick={() => set(sample(kind, true))}>
            {t('Leer starten', 'Start blank')}
          </button>
        </div>
        <div className="people">
          {people.map((p, i) => (
            <div key={i}>
              <input
                aria-label={'Name ' + (i + 1)}
                value={displayName(p)}
                placeholder={'Person ' + (i + 1)}
                enterKeyHint="next"
                autoComplete="off"
                maxLength={22}
                onChange={(e) =>
                  patch({ people: people.map((v, k) => (i === k ? e.target.value : v)) })
                }
              />
              {count > 2 && (
                <button
                  aria-label={t('Entfernen ', 'Remove ') + names[i]}
                  onClick={() => remove(i)}
                >
                  <X size={17} />
                </button>
              )}
            </div>
          ))}
        </div>
        {count < 30 && (
          <button className="more" onClick={e => addAndFocus(e, add, '.people input')}>
            <Plus size={18} />
            {t('Person hinzufügen', 'Add person')}
          </button>
        )}
        {rentMode ? (
          <div className="rentfields">
            {field(t('Kaltmiete', 'Base rent'), rent, (v) => patch({ rent: v }))}
            {field(t('Nebenkosten', 'Utilities'), utilities, (v) => patch({ utilities: v }))}
            {field(
              t('Gemeinschaftsfläche', 'Common space'),
              common,
              (v) => patch({ common: v }),
              'm²',
            )}
            {rooms.map((r, i) => (
              <div key={i}>
                {field(
                  names[i],
                  r,
                  (v) => patch({ rooms: rooms.map((x, k) => (k === i ? v : x)) }),
                  'm²',
                )}
              </div>
            ))}
          </div>
        ) : (
          <>
            <h2>{t('Ausgaben', 'Expenses')}</h2>
            {items.map(({ title, amount, payer, members }, i) => (
              <fieldset key={i}>
                <legend className="sr-only">
                  {t('Ausgabe ', 'Expense ')}
                  {i + 1}
                </legend>
                <div className="entry">
                  <input
                    aria-label={t('Ausgabe ', 'Expense ') + (i + 1)}
                    value={Array.isArray(title) ? t(...title) : title}
                    placeholder={t('Beschreibung', 'Description')}
                    enterKeyHint="next"
                    maxLength={55}
                    onChange={(e) => change(i, { title: e.target.value })}
                  />
                  <span className="num">
                    <input
                      aria-label={t('Betrag ', 'Amount ') + (i + 1)}
                      value={amount}
                      enterKeyHint={!food && i === items.length - 1 ? 'done' : 'next'}
                      inputMode="decimal"
                      maxLength={9}
                      onChange={(e) => change(i, { amount: e.target.value })}
                    />
                    €
                  </span>
                  <button
                    disabled={items.length === 1}
                    aria-label={t('Ausgabe löschen ', 'Delete expense ') + (i + 1)}
                    onClick={() => patch({ items: items.filter((_, k) => i !== k) })}
                  >
                    <X size={18} />
                  </button>
                </div>
                <label>
                  {t('Bezahlt von', 'Paid by')}{' '}
                  <select
                    value={payer}
                    onChange={(e) => change(i, { payer: Number(e.target.value) })}
                  >
                    <option disabled value={-1}>
                      {t('Wählen', 'Choose')}
                    </option>
                    {names.map((n, k) => (
                      <option value={k} key={k}>
                        {n}
                      </option>
                    ))}
                  </select>
                </label>
                <div className="members">
                  {t('Für', 'For')}
                  {names.map((n, k) => (
                    <button
                      key={k}
                      aria-pressed={members.includes(k)}
                      onClick={() =>
                        change(i, {
                          members: members.includes(k)
                            ? members.filter((v) => v !== k)
                            : [...members, k].sort((a, b) => a - b),
                        })
                      }
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </fieldset>
            ))}
            <button
              className="more"
              onClick={e => addAndFocus(e, () => patch({
                items: [
                  ...items,
                  { title: '', amount: '', payer: 0, members: names.map((_, i) => i) },
                ],
              }), '.entry > input')}
            >
              <Plus size={18} />
              {t('Ausgabe hinzufügen', 'Add expense')}
            </button>
            {food && (
              <div className="rentfields">
                {field(t('Trinkgeld', 'Tip'), tip, (v) => patch({ tip: v }), '%')}
                <p>
                  {t(
                    'Das Trinkgeld wird anteilig geteilt. Es wird von der Person bezahlt, die den ersten Posten übernimmt.',
                    'Tip is proportional to each share and paid by whoever covered the first item.',
                  )}
                </p>
              </div>
            )}
          </>
        )}
        <button className="reset" onClick={() => set(sample(kind))}>
          {t('Beispiel laden', 'Load example')}
        </button>
      </div>
      <aside className="bill" tabIndex={-1}>
        <button className="ledger-jump" onClick={e => moveTo(e, '.ledger')}>
          {t('Eingaben', 'Inputs')} ↑
        </button>
        <div aria-live="polite">
          <p className="label">
            {rentMode ? t('Monatsmiete', 'Monthly rent') : t('Gesamtbetrag', 'Total')}
          </p>
          {!result ? (
            <p>
              {duplicate
                ? t('Bitte verwende unterschiedliche Namen.', 'Please use distinct names.')
                : rentMode
                  ? t(
                      'Gib Miete, Nebenkosten und Flächen bis 1.000 m² ein.',
                      'Enter rent, utilities and areas up to 1,000 m².',
                    )
                  : t(
                      'Prüfe die Beträge, die zahlende Person und die Auswahl pro Ausgabe.',
                      'Check amounts, payers and participants for each item.',
                    ) +
                    (food ? t(' Trinkgeld zwischen 0 und 100 %.', ' Tip must be 0 to 100%.') : '')}
            </p>
          ) : (
            <>
              <strong>{euro(result.total)}</strong>
              {food && (
                <p>
                  {t('Davon Trinkgeld ', 'Tip included ')}
                  {euro(result.bonus)}
                </p>
              )}
              <div className="shares">
                <div>
                  <span>{t('Name', 'Name')}</span>
                  {!rentMode && <span>{t('Bezahlt', 'Paid')}</span>}
                  <span>{t('Anteil', 'Share')}</span>
                </div>
                {names.map((n, i) => (
                  <div key={i}>
                    <b>{n}</b>
                    {!rentMode && <span>{euro(result.paid[i])}</span>}
                    <span>{euro(result.costs[i])}</span>
                  </div>
                ))}
              </div>
              {!rentMode && (
                <>
                  <h3>{t('Wer zahlt wem?', 'Who pays whom?')}</h3>
                  {transfers.length
                    ? transfers.map((x) => <p key={x}>{x}</p>)
                    : t('Alles ausgeglichen.', 'All settled.')}
                </>
              )}
            </>
          )}
        </div>
        {result && <Share onShare={stats.share} text={summary} de={de} key={summary} />}
        <small>
          {t(
            'Restcent verteilen wir nach Nachkommarest, bei Gleichstand nach Reihenfolge. Die Eingaben gehen beim Verlassen verloren.',
            'Spare cents go to the largest remainders, then in list order. Leaving clears your inputs.',
          )}
        </small>
        <a href={de ? '/hilfe/' : '/en/hilfe/'}>
          {t('Hilfe zum Rechner', 'Calculator help')} <ArrowRight size={15} />
        </a>
      </aside>
    </section>
  )
}
