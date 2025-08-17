import { ReactNode } from 'react';
import { DashboardLayout } from './_components/dashboard-layout';

type LayoutProps = {
    children: ReactNode;
};

const Layout = ({ children }: LayoutProps) => {
    return (
        <DashboardLayout>
            {/* topbar sidebar */}
            {children}
        </DashboardLayout>
    );
};

export default Layout;
