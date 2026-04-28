import { useEffect, useMemo, useState } from 'react';

const CHART_COLORS = [
  '#055c9d',
  '#0f9bb3',
  '#f4a261',
  '#e76f51',
  '#2a9d8f',
  '#7b6db8',
  '#ffb703',
  '#3a86ff'
];

function buildPieSegments(items) {
  const total = items.reduce((sum, item) => sum + Number(item.totalEmission || 0), 0);

  if (!total) {
    return { gradient: '', legend: [] };
  }

  let current = 0;
  const legend = items.map((item, index) => {
    const value = Number(item.totalEmission || 0);
    const start = (current / total) * 100;
    current += value;
    const end = (current / total) * 100;
    const color = CHART_COLORS[index % CHART_COLORS.length];

    return {
      label: item.sourceType,
      value,
      color,
      start,
      end
    };
  });

  const gradient = legend
    .map((item) => `${item.color} ${item.start}% ${item.end}%`)
    .join(', ');

  return {
    gradient: `conic-gradient(${gradient})`,
    legend
  };
}

function HomePage({ currentOrg, apiBase }) {
  const [pieData, setPieData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function loadPieData() {
      setIsLoading(true);
      setError('');

      try {
        const params = new URLSearchParams();

        if (currentOrg?.organizationId) {
          params.set('organizationId', String(currentOrg.organizationId));
        }

        const url = params.toString()
          ? `${apiBase}/emissions/pie?${params.toString()}`
          : `${apiBase}/emissions/pie`;
        const response = await fetch(url);
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'Could not load emission data.');
        }

        if (isMounted) {
          setPieData(data.data || []);
        }
      } catch (requestError) {
        if (isMounted) {
          setError(requestError.message);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadPieData();

    return () => {
      isMounted = false;
    };
  }, [apiBase, currentOrg?.organizationId]);

  const totalEmission = useMemo(
    () => pieData.reduce((sum, item) => sum + Number(item.totalEmission || 0), 0),
    [pieData]
  );

  const chart = useMemo(() => buildPieSegments(pieData), [pieData]);

  if (error) {
    return (
      <section className="panel">
        <h2>Home</h2>
        <p className="form-message error">{error}</p>
      </section>
    );
  }

  return (
    <section className="panel">
      <h2>Welcome, {currentOrg?.name || 'Organization'}</h2>
      <p className="intro">Here is your emissions breakdown for the previous month.</p>
      <div className="grid-cards">
        <article className="card">
          <h3>Organization Profile</h3>
          <p><strong>Name:</strong> {currentOrg?.name || 'N/A'}</p>
          <p><strong>Industry:</strong> {currentOrg?.industry || 'N/A'}</p>
        </article>
        <article className="card pie-card">
          <h3>Emissions by Source</h3>
          {isLoading ? (
            <p>Loading emission totals...</p>
          ) : (
            <div className="pie-layout">
              {chart.gradient ? (
                <div className="pie-chart" style={{ background: chart.gradient }} />
              ) : (
                <div className="pie-empty">No emissions recorded last month.</div>
              )}
              <div className="pie-legend">
                <p className="pie-total">Total: {totalEmission.toFixed(2)}</p>
                {chart.legend.map((item) => (
                  <div className="pie-row" key={item.label}>
                    <span className="pie-swatch" style={{ background: item.color }} />
                    <span>{item.label}</span>
                    <span>{item.value.toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </article>
      </div>
    </section>
  );
}

export default HomePage;
