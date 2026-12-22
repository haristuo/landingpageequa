import { addAndFocus, advanceField, euroFormatter, moveTo } from './lib/ledger'
import { useCalculatorStats } from './lib/useCalculatorStats'
import { useState } from 'react'
import { ArrowRight, Plus, X } from 'lucide-react'
import { cents } from './settle'
import { Share } from './Calculator'
import { useLang } from './LanguageContext'
import { calculate, fieldLabel, fieldUnit, initialSplit, models } from './special'

const errors = {
  percent: [
    'Gib für jede Person einen Prozentsatz ein. Zusammen müssen es 100 % sein.',
    'Enter a percentage for each person. The percentages must add up to 100%.',
  ],
  income: [
    'Trage die Kosten und alle Nettoeinkommen ein. Mindestens ein Einkommen muss größer als null sein.',
    'Enter costs and all net incomes. At least one income must be positive.',
  ],
  shares: [
    'Trage die Kosten und Anteile ein. Mindestens ein Anteil muss größer als null sein.',
    'Enter the cost and shares. At least one share must be positive.',
  ],
  nights: [
    'Trage die Kosten und ganze Nächte pro Person ein. Insgesamt ist mindestens eine Nacht nötig.',
    'Enter the price and whole nights per guest. Include at least one night in total.',
  ],
  kept: [
    'Gib die Rechnung ohne Pfand, das Stückpfand und ganze Stückzahlen ein. Du kannst nur ausgeliehene Stücke behalten.',
    'Enter the bill excluding deposits, the deposit per item and whole item counts. You cannot keep more than you borrowed.',
  ],
  paid: [
    'Gib die Ausgaben und alle Einzahlungen ein. Verwende 0 für fehlende Beträge.',
    'Enter expenses and all contributions. Use 0 for missing amounts.',
  ],
  trinkgeldrechner: [
    'Gib einen positiven Rechnungsbetrag und 0 bis 100 % Trinkgeld ein.',
    'Enter a positive bill and a tip from 0 to 100%.',
  ],
  fahrtkostenrechner: [
    'Prüfe Strecke, Verbrauch und Preis. Gib 0 für fehlende Zusatzkosten ein.',
    'Check distance, consumption and price. Enter 0 if you have no extra costs.',
  ],
}
export function SpecialCalculator({ id, label }) {
  const { lang, root } = useLang()
  const de = lang === 'de',
    l = Number(!de),
    t = (a, b) => (de ? a : b)
  const [state, set] = useState(() => initialSplit(id))
  const { values, people } = state
  const { weight } = models[id]
  const names = people.map(({ name }, i) => name.trim() || 'Person ' + (i + 1))
  const duplicate = new Set(names.map((n) => n.toLowerCase())).size !== names.length
  const result = duplicate ? null : calculate(id, state)
  const euro = euroFormatter(de)
  const update = (people) => set({ ...state, people })
  const edit = (index, patch) =>
    update(people.map((p, i) => (i === index ? { ...p, ...patch } : p)))
  const input = (key, value, onChange, caption = fieldLabel(key, l)) => (
    <label key={key}>
      {caption}
      <span className="num">
        <input
          aria-label={caption}
          enterKeyHint="next"
          inputMode={['items', 'nights', 'kept'].includes(key) ? 'numeric' : 'decimal'}
          maxLength={9}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        {fieldUnit(key)}
      </span>
    </label>
  )
  const percentSum = weight === 'percent' && people.reduce((sum, p) => sum + cents(p.value), 0)
  const additions = []
  if (result?.nights) additions.push(t('Personennächte', 'Guest nights') + ' · ' + result.nights)
  if (result?.tip != null)
    additions.push(t('Davon Trinkgeld', 'Tip included') + ' · ' + euro(result.tip))
  if (result?.fuel != null)
    additions.push(t('Davon Kraftstoff', 'Fuel included') + ' · ' + euro(result.fuel))
  if (result?.refund != null)
    additions.push(t('Erstattetes Pfand', 'Deposit refunded') + ' · ' + euro(result.refund))
  if (result?.balance)
    additions.push(
      (result.left < 0 ? t('Fehlbetrag', 'Shortfall') : t('Rest in der Kasse', 'Left in the pot')) +
        ' · ' +
        euro(Math.abs(result.left)),
    )
  const balance = result?.balance?.map(
    (b, i) =>
      names[i] +
      ' · ' +
      (b === 0
        ? t('ausgeglichen', 'settled')
        : (b > 0 ? t('bekommt ', 'gets back ') : t('zahlt noch ', 'owes ')) + euro(Math.abs(b))),
  )
  // A shared summary contains the resulting amounts, never incomes or raw form inputs.
  const stats = useCalculatorStats(id, lang, state, Boolean(result))
  const summary =
    result &&
    [
      'Equa · ' + label + ' · ' + euro(result.total),
      ...additions,
      ...names.map((n, i) => n + ' · ' + euro(result.costs[i])),
      ...(balance || []),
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
          <button className="reset" onClick={() => set(initialSplit(id, true))}>
            {t('Leer starten', 'Start blank')}
          </button>
        </div>
        <div className="people">
          {people.map(({ name }, i) => (
            <div key={i}>
              <input
                aria-label={'Name ' + (i + 1)}
                value={name}
                placeholder={'Person ' + (i + 1)}
                enterKeyHint="next"
                autoComplete="off"
                maxLength={22}
                onChange={(e) => edit(i, { name: e.target.value })}
              />
              {people.length > 2 && (
                <button
                  aria-label={t('Entfernen ', 'Remove ') + names[i]}
                  onClick={() => update(people.filter((_, k) => k !== i))}
                >
                  <X size={17} />
                </button>
              )}
            </div>
          ))}
        </div>
        {people.length < 30 && (
          <button className="more" onClick={e => addAndFocus(e, () => update([...people, { name: '', value: '' }]), '.people input')}>
            <Plus size={18} />
            {t('Person hinzufügen', 'Add person')}
          </button>
        )}
        <div className="rentfields">
          {Object.entries(values).map(([key, v]) =>
            input(key, v, (x) => set({ ...state, values: { ...values, [key]: x } })),
          )}
          {weight && (
            <fieldset>
              <legend>{fieldLabel(weight, l)}</legend>
              {people.map(({ value }, i) => (
                <div key={i}>{input(weight, value, (v) => edit(i, { value: v }), names[i])}</div>
              ))}
            </fieldset>
          )}
          {Number.isFinite(percentSum) && (
            <small>
              {t('Summe der Anteile', 'Total percentage') +
                ' · ' +
                (percentSum / 100).toLocaleString(lang) +
                ' %'}
            </small>
          )}
          {weight === 'kept' && (
            <small>
              {t(
                'Rechnung ohne Pfand. Trage 0 ein, wenn jemand alles zurückgibt.',
                'Exclude deposits from the bill. Enter 0 for anyone who returns everything.',
              )}
            </small>
          )}
          {weight === 'income' && (
            <small>
              {t(
                'Nutze für alle denselben Zeitraum. Geteilt werden nur Namen und Kostenanteile.',
                'Use the same time period for everyone. Only names and cost shares appear in the split.',
              )}
            </small>
          )}
        </div>
        <button className="reset" onClick={() => set(initialSplit(id))}>
          {t('Beispiel laden', 'Load example')}
        </button>
      </div>
      <aside className="bill" tabIndex={-1}>
        <button className="ledger-jump" onClick={e => moveTo(e, '.ledger')}>
          {t('Eingaben', 'Inputs')} ↑
        </button>
        <div aria-live="polite">
          <p className="label">{t('Gesamtbetrag', 'Total')}</p>
          {!result ? (
            <p>
              {duplicate
                ? t('Bitte verwende unterschiedliche Namen.', 'Please use different names.')
                : errors[weight || id][l]}
            </p>
          ) : (
            <>
              <strong>{euro(result.total)}</strong>
              {additions.map((line) => (
                <p key={line}>{line}</p>
              ))}
              <div className="shares">
                <div>
                  <span>Name</span>
                  <span>{t('Anteil', 'Share')}</span>
                </div>
                {names.map((name, i) => (
                  <div key={i}>
                    <b>{name}</b>
                    <span>{euro(result.costs[i])}</span>
                  </div>
                ))}
              </div>
              {balance && (
                <>
                  <h3>{t('Ausgleich mit der Kasse', 'Settle with the pot')}</h3>
                  {balance.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </>
              )}
            </>
          )}
        </div>
        {result && <Share onShare={stats.share} key={summary} text={summary} de={de} />}
        <small>
          {t(
            'Restcent gehen an die größten Nachkommareste, bei Gleichstand der Reihe nach. Kopiere das Ergebnis vor dem Schließen.',
            'Spare cents go to the largest remainders, then in list order. Copy the result before closing.',
          )}
        </small>
        <a href={root + 'hilfe/'}>
          {t('Hilfe zum Rechner', 'Calculator help')} <ArrowRight size={15} />
        </a>
      </aside>
    </section>
  )
}
