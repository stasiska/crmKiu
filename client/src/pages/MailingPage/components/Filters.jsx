import React, { useContext } from 'react';
import { AppContext } from '../../../context/AppContext';

const inputStyle = {
  minHeight: '42px',
  border: '1px solid #d9e0e8',
  borderRadius: '8px',
  width: '100%',
  padding: '0 12px',
};

const Filters = () => {
  const { filters, setFilters, setSelectedRecipientIds, filtersOptions, recipientOrganizations, recipientEmails } = useContext(AppContext);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setSelectedRecipientIds([]);
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="filters-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '18px' }}>
      <div className="filter-group">
        <label htmlFor="filterOrg" style={{ display: 'block', marginBottom: '6px', color: '#4b5563', fontSize: '12px', fontWeight: 600 }}>Организация</label>
        <input
          id="filterOrg"
          name="organization"
          list="recipient-organizations"
          className="form-control"
          placeholder="Введите или выберите организацию"
          value={filters.organization || ''}
          onChange={handleFilterChange}
          style={inputStyle}
        />
        <datalist id="recipient-organizations">
          {recipientOrganizations.map((o) => (
            <option key={o.organization} value={o.organization} />
          ))}
        </datalist>
      </div>

      <div className="filter-group">
        <label htmlFor="filterDirection" style={{ display: 'block', marginBottom: '6px', color: '#4b5563', fontSize: '12px', fontWeight: 600 }}>Направление</label>
        <input
          id="filterDirection"
          name="direction"
          list="recipient-directions"
          className="form-control"
          placeholder="Введите или выберите направление"
          value={filters.direction || ''}
          onChange={handleFilterChange}
          style={inputStyle}
        />
        <datalist id="recipient-directions">
          {(filtersOptions.directions || []).map((direction) => (
            <option key={direction} value={direction} />
          ))}
        </datalist>
      </div>

      <div className="filter-group search-group">
        <label htmlFor="searchInput" style={{ display: 'block', marginBottom: '6px', color: '#4b5563', fontSize: '12px', fontWeight: 600 }}>Поиск по email</label>
        <input
          type="email"
          id="searchInput"
          name="search"
          list="recipient-emails"
          className="form-control"
          placeholder="Введите или выберите email"
          value={filters.search || ''}
          onChange={handleFilterChange}
          style={inputStyle}
        />
        <datalist id="recipient-emails">
          {recipientEmails.map((email) => (
            <option key={email} value={email} />
          ))}
        </datalist>
      </div>

      <div style={{ gridColumn: '1 / -1', padding: '16px', border: '1px solid #d9e0e8', borderRadius: '10px', background: '#f8fafc' }}>
        <label style={{ display: 'flex', gap: '8px', alignItems: 'center', fontWeight: 600, color: '#1f2937', cursor: 'pointer' }}>
          <input type="checkbox" checked={filters.lastSentMinDays !== '' || filters.lastSentMaxDays !== ''} onChange={(e) => {
            setSelectedRecipientIds([]);
            setFilters(prev => ({ ...prev, lastSentMinDays: e.target.checked ? '0' : '', lastSentMaxDays: e.target.checked ? '7' : '' }));
          }} />
          Исключить получателей по времени последней отправки
        </label>
        {(filters.lastSentMinDays !== '' || filters.lastSentMaxDays !== '') && (
          <>
            <p style={{ color: '#6b7280', fontSize: '12px', margin: '8px 0 14px' }}>Исключаются адреса, последняя успешная отправка которым была в выбранном диапазоне полных суток назад. Без истории отправок остаются в списке.</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
              {[['lastSentMinDays', 'От'], ['lastSentMaxDays', 'До включительно']].map(([name, label]) => (
                <div key={name} style={{ flex: '1 1 220px' }}>
                  <label htmlFor={name} style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151' }}>{label}, дней</label>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '6px' }}>
                    <input type="range" aria-label={`${label}, дней назад`} min="0" max="365" step="1" value={Math.min(Number(filters[name]) || 0, 365)} onChange={handleFilterChange} name={name} style={{ flex: 1, accentColor: '#1557a6' }} />
                    <input id={name} type="number" min="0" max="36500" step="1" name={name} value={filters[name]} onChange={handleFilterChange} style={{ ...inputStyle, width: '90px' }} />
                  </div>
                  <small style={{ color: '#6b7280' }}>Ползунок: 0–365 дней; число можно ввести вручную</small>
                </div>
              ))}
            </div>
            {([filters.lastSentMinDays, filters.lastSentMaxDays].some(value => value !== '' && (!/^\d+$/.test(value) || Number(value) > 36500)) ||
              (filters.lastSentMinDays !== '' && filters.lastSentMaxDays !== '' && Number(filters.lastSentMinDays) > Number(filters.lastSentMaxDays))) && (
              <div style={{ color: '#b91c1c', fontSize: '12px', marginTop: '6px' }}>Укажите целые числа от 0 до 36500; значение «от» не должно превышать «до».</div>
            )}
          </>
        )}
      </div>
      <label style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#4b5563', fontSize: '13px', cursor: 'pointer' }}>
        <input
          type="checkbox"
          checked={!!filters.availableOnly}
          onChange={(e) => {
            setSelectedRecipientIds([]);
            setFilters(prev => ({ ...prev, availableOnly: e.target.checked }));
          }}
        />
        Только получатели без отправок за последние 24 часа
      </label>
    </div>
  );
};

export default Filters;
