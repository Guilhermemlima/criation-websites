import { Sidebar } from '@/components/dashboard/sidebar';
import { ConfirmProvider } from '@/components/ui/confirm';

export default function PanelLayout({ children }: { children: React.ReactNode }) {
  return (
    <ConfirmProvider>
    <div className="min-h-svh lg:pl-[15.5rem]">
      <Sidebar />
      <main className="mx-auto w-full max-w-6xl px-4 pt-16 pb-16 sm:px-6 lg:px-8 lg:pt-10">
        {children}
      </main>
    </div>
    </ConfirmProvider>
  );
}
