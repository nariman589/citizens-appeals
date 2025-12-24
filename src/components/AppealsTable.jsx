import { Table, Tag, Card } from 'antd';

const AppealsTable = ({ appeals, onAppealClick }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'В работе':
        return 'processing';
      case 'Решено':
        return 'success';
      case 'Отклонено':
        return 'error';
      default:
        return 'default';
    }
  };

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 80,
      sorter: (a, b) => a.id - b.id,
    },
    {
      title: 'Категория',
      dataIndex: 'category',
      key: 'category',
      ellipsis: true,
    },
    {
      title: 'Адрес',
      dataIndex: 'address',
      key: 'address',
      ellipsis: true,
    },
    {
      title: 'Статус',
      dataIndex: 'status',
      key: 'status',
      render: (status) => <Tag color={getStatusColor(status)}>{status}</Tag>,
      filters: [
        { text: 'В работе', value: 'В работе' },
        { text: 'Решено', value: 'Решено' },
        { text: 'Отклонено', value: 'Отклонено' },
      ],
      onFilter: (value, record) => record.status === value,
    },
    {
      title: 'Дата регистрации',
      dataIndex: 'created_at',
      key: 'created_at',
      sorter: (a, b) => new Date(a.created_at) - new Date(b.created_at),
    },
  ];

  return (
    <Card title="Список обращений" style={{ height: '100%' }}>
      <Table
        dataSource={appeals}
        columns={columns}
        rowKey="id"
        pagination={{
          pageSize: 10,
          showSizeChanger: false,
          showTotal: (total) => `Всего: ${total} обращений`,
        }}
        onRow={(record) => ({
          onClick: () => onAppealClick(record),
          style: { cursor: 'pointer' },
        })}
        scroll={{ x: 800 }}
      />
    </Card>
  );
};

export default AppealsTable;
