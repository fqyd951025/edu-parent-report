import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';
import { LandingPage } from './pages/LandingPage';
import { FormPage } from './pages/FormPage';
import { ReportPage } from './pages/ReportPage';
import { LoginPage } from './pages/LoginPage';
import { SubscribePage } from './pages/SubscribePage';
import { ReportListPage } from './pages/ReportListPage';
import { TrackingPage } from './pages/TrackingPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { SampleReportPage } from './pages/SampleReportPage';

/** 根组件 + 完整路由配置 */
const App: React.FC = () => {
  return (
    <AppLayout>
      <Routes>
        {/* 首页 */}
        <Route path="/" element={<LandingPage />} />

        {/* 信息采集 */}
        <Route path="/form" element={<FormPage />} />

        {/* 诊断报告 */}
        <Route path="/report/:id" element={<ReportPage />} />

        {/* 示范报告 */}
        <Route path="/sample/:index" element={<SampleReportPage />} />

        {/* 登录 */}
        <Route path="/login" element={<LoginPage />} />

        {/* 订阅 */}
        <Route path="/subscribe" element={<SubscribePage />} />

        {/* 报告列表 */}
        <Route path="/reports" element={<ReportListPage />} />

        {/* 每周追踪 */}
        <Route path="/tracking/:reportId" element={<TrackingPage />} />

        {/* 隐私政策 */}
        <Route path="/privacy" element={<PrivacyPage />} />

        {/* 404 */}
        <Route
          path="*"
          element={
            <div className="flex flex-col items-center justify-center py-20 px-6">
              <span className="text-5xl mb-4">🔍</span>
              <h2 className="text-xl font-semibold text-gray-800 mb-2">页面未找到</h2>
              <p className="text-sm text-gray-500">请检查网址是否正确</p>
            </div>
          }
        />
      </Routes>
    </AppLayout>
  );
};

export default App;
