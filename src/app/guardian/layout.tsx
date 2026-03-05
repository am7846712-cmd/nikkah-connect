import GuardianBottomNav from "@/components/GuardianBottomNav";
import { GuardianProvider } from "@/context/GuardianContext";

export default function GuardianLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <GuardianProvider>
            <main style={{
                paddingBottom: 'calc(80px + env(safe-area-inset-bottom))',
                minHeight: '100vh',
                background: '#F9FAFB',
                maxWidth: 'var(--max-width, 500px)',
                margin: '0 auto',
                overflowX: 'hidden',
                position: 'relative',
            }}>
                {children}
                <GuardianBottomNav />
            </main>
        </GuardianProvider>
    );
}
