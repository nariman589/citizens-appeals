import { useState, useEffect } from 'react';
import { Layout, Row, Col, Spin } from 'antd';
import AppealsTable from './components/AppealsTable';
import AppealsMap from './components/AppealsMap';
import FilterPanel from './components/FilterPanel';
import DetailModal from './components/DetailModal';
import './App.css';

const { Header, Content } = Layout;

function App() {
  const [appeals, setAppeals] = useState([]);
  const [filteredAppeals, setFilteredAppeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedAppeal, setSelectedAppeal] = useState(null);
  const [filters, setFilters] = useState({
    status: '',
    search: ''
  });

  useEffect(() => {
    fetch('/data.json')
      .then(response => response.json())
      .then(data => {
        setAppeals(data);
        setFilteredAppeals(data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Ошибка загрузки данных:', error);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    let result = [...appeals];

    if (filters.status) {
      result = result.filter(appeal => appeal.status === filters.status);
    }

    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      result = result.filter(appeal =>
        appeal.category.toLowerCase().includes(searchLower) ||
        appeal.address.toLowerCase().includes(searchLower)
      );
    }

    setFilteredAppeals(result);
  }, [filters, appeals]);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleAppealClick = (appeal) => {
    setSelectedAppeal(appeal);
  };

  const handleModalClose = () => {
    setSelectedAppeal(null);
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <Spin size="large" />
      </div>
    );
  }

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ background: '#1890ff', padding: '0 24px' }}>
        <h1 style={{ color: 'white', margin: '16px 0' }}>Система обращений граждан</h1>
      </Header>
      <Content style={{ padding: '24px' }}>
        <FilterPanel onFilterChange={handleFilterChange} />
        <Row gutter={[16, 16]} style={{ marginTop: '16px' }}>
          <Col xs={24} lg={14}>
            <AppealsTable
              appeals={filteredAppeals}
              onAppealClick={handleAppealClick}
            />
          </Col>
          <Col xs={24} lg={10}>
            <AppealsMap
              appeals={filteredAppeals}
              onMarkerClick={handleAppealClick}
            />
          </Col>
        </Row>
      </Content>
      <DetailModal
        appeal={selectedAppeal}
        visible={!!selectedAppeal}
        onClose={handleModalClose}
      />
    </Layout>
  );
}

export default App;
