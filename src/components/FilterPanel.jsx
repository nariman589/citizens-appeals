import { Card, Row, Col, Select, Input } from 'antd';
import { SearchOutlined } from '@ant-design/icons';

const { Option } = Select;

const FilterPanel = ({ onFilterChange }) => {
  const handleStatusChange = (value) => {
    onFilterChange(prev => ({ ...prev, status: value }));
  };

  const handleSearchChange = (e) => {
    onFilterChange(prev => ({ ...prev, search: e.target.value }));
  };

  return (
    <Card>
      <Row gutter={16}>
        <Col xs={24} sm={12} md={8}>
          <div style={{ marginBottom: '8px', fontWeight: 'bold' }}>Фильтр по статусу:</div>
          <Select
            placeholder="Все статусы"
            style={{ width: '100%' }}
            onChange={handleStatusChange}
            allowClear
          >
            <Option value="В работе">В работе</Option>
            <Option value="Решено">Решено</Option>
            <Option value="Отклонено">Отклонено</Option>
          </Select>
        </Col>
        <Col xs={24} sm={12} md={8}>
          <div style={{ marginBottom: '8px', fontWeight: 'bold' }}>Поиск по категории или адресу:</div>
          <Input
            placeholder="Введите текст для поиска"
            prefix={<SearchOutlined />}
            onChange={handleSearchChange}
            allowClear
          />
        </Col>
      </Row>
    </Card>
  );
};

export default FilterPanel;
