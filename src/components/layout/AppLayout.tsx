import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Header } from './Header';
import { BottomNav } from './BottomNav';

interface AppLayoutProps {
  children: React.ReactNode;
}

/** 全局布局壳（Header + 底部导航） */
export const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();

  // 隐藏底部导航的页面
  const hideBottomNavPaths = ['/form', '/login', '/privacy'];
  const showBottomNav = !hideBottomNavPaths.some((p) => location.pathname.startsWith(p));

  // 隐藏 Header 的页面
  const hideHeaderPaths = ['/form'];
  const showHeader = !hideHeaderPaths.some((p) => location.pathname.startsWith(p));

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {showHeader && <Header />}
      <main
        className="flex-1"
        style={{
          paddingTop: showHeader ? '56px' : 0,
          paddingBottom: showBottomNav ? '64px' : 0,
        }}
      >
        {children}
      </main>
      {showBottomNav && <BottomNav />}
    </div>
  );
};
