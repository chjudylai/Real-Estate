import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { MainLayout } from './components/layout/MainLayout';
import { PropertyList } from './pages/PropertyList';
import { PropertyForm } from './pages/PropertyForm';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Navigate to="/properties" replace />} />
          <Route path="properties" element={<PropertyList />} />
          <Route path="properties/new" element={<PropertyForm />} />
          <Route path="properties/:id" element={<PropertyForm />} />
          <Route path="leases" element={<div>租約管理 (開發中)</div>} />
          <Route path="tenants" element={<div>房客管理 (開發中)</div>} />
          <Route path="agents" element={<div>仲介管理 (開發中)</div>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
