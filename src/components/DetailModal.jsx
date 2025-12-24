import { Modal, Descriptions, Tag, Image } from 'antd';

const DetailModal = ({ appeal, visible, onClose }) => {
  if (!appeal) return null;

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

  return (
    <Modal
      title={`Детальная информация об обращении #${appeal.id}`}
      open={visible}
      onCancel={onClose}
      footer={null}
      width={800}
    >
      <Descriptions bordered column={1}>
        <Descriptions.Item label="ID">{appeal.id}</Descriptions.Item>
        <Descriptions.Item label="Категория">{appeal.category}</Descriptions.Item>
        <Descriptions.Item label="Адрес">{appeal.address}</Descriptions.Item>
        <Descriptions.Item label="Статус">
          <Tag color={getStatusColor(appeal.status)}>{appeal.status}</Tag>
        </Descriptions.Item>
        <Descriptions.Item label="Дата регистрации">{appeal.created_at}</Descriptions.Item>
        <Descriptions.Item label="Описание">{appeal.description}</Descriptions.Item>
        <Descriptions.Item label="Координаты">
          {appeal.latitude}, {appeal.longitude}
        </Descriptions.Item>
        {appeal.photo && (
          <Descriptions.Item label="Фото">
            <Image
              src={appeal.photo}
              alt={`Обращение ${appeal.id}`}
              style={{ maxWidth: '100%' }}
            />
          </Descriptions.Item>
        )}
      </Descriptions>
    </Modal>
  );
};

export default DetailModal;
