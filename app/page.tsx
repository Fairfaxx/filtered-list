import List from './components/List';

const transactions = [
  {
    id: 1,
    merchant: 'AWS',
    amount: 2400,
    category: 'Software',
    date: '2025-05-01',
    status: 'approved' as const,
  },
  {
    id: 2,
    merchant: 'Uber',
    amount: 45,
    category: 'Travel',
    date: '2025-05-02',
    status: 'pending' as const,
  },
  {
    id: 3,
    merchant: 'Notion',
    amount: 160,
    category: 'Software',
    date: '2025-05-03',
    status: 'approved' as const,
  },
  {
    id: 4,
    merchant: 'Delta Airlines',
    amount: 850,
    category: 'Travel',
    date: '2025-05-03',
    status: 'declined' as const,
  },
  {
    id: 5,
    merchant: 'Figma',
    amount: 300,
    category: 'Software',
    date: '2025-05-04',
    status: 'approved' as const,
  },
  {
    id: 6,
    merchant: 'WeWork',
    amount: 1200,
    category: 'Office',
    date: '2025-05-04',
    status: 'pending' as const,
  },
];

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <List transactions={transactions} />
      </main>
    </div>
  );
}
