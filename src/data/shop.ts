/**
 * Real totals from the public "Sample - Superstore" file: 9,994 order lines of an
 * office supply shop, 2014 to 2017. Every figure on the site comes from here.
 */
export const shop = {
  file: 'superstore.csv',
  rows: 9994,
  columns: 21,
  figures: [
    { label: 'Total sales', value: '$2.3M' },
    { label: 'Total profit', value: '$286K' },
    { label: 'Orders', value: '5,009' },
    { label: 'Customers', value: '793' },
  ],
  charts: [
    {
      id: 'sales',
      question: 'How have sales changed over time?',
      title: 'Sales by quarter',
      insight: 'The last quarter is the strongest in every year.',
      kind: 'line',
      points: [
        ['2014 Q1', 74448], ['2014 Q2', 86539], ['2014 Q3', 143633], ['2014 Q4', 179628],
        ['2015 Q1', 68852], ['2015 Q2', 89124], ['2015 Q3', 130260], ['2015 Q4', 182297],
        ['2016 Q1', 93237], ['2016 Q2', 136082], ['2016 Q3', 143787], ['2016 Q4', 236099],
        ['2017 Q1', 123145], ['2017 Q2', 133764], ['2017 Q3', 196252], ['2017 Q4', 280054],
      ],
    },
    {
      id: 'discounts',
      question: 'Do big discounts pay off?',
      title: 'Profit by discount',
      insight: 'Order lines discounted by more than 20% lost money.',
      kind: 'bar',
      points: [['None', 320988], ['Up to 20%', 100785], ['Over 20%', -135376]],
    },
    {
      id: 'products',
      question: 'Which products lose money?',
      title: 'Profit by product type',
      insight: 'The three best and the three worst.',
      kind: 'bar',
      points: [['Copiers', 55618], ['Phones', 44516], ['Accessories', 41937], ['Supplies', -1189], ['Bookcases', -3473], ['Tables', -17725]],
    },
    {
      id: 'regions',
      question: 'Which region earns the most?',
      title: 'Profit by region',
      insight: 'The West earns almost three times what Central does.',
      kind: 'bar',
      points: [['West', 108418], ['East', 91523], ['South', 46749], ['Central', 39706]],
    },
  ] as { id: string; question: string; title: string; insight: string; kind: 'line' | 'bar'; points: [string, number][] }[],
};

export const dollars = (v: number) => `${v < 0 ? '−' : ''}$${Math.abs(v).toLocaleString('en-US')}`;
export const short = (v: number) => {
  const n = Math.abs(v);
  return `${v < 0 ? '−' : ''}$${n >= 99_950 ? Math.round(n / 1000) : (n / 1000).toFixed(1)}K`;
};
