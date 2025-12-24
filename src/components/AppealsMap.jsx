import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Card, Tag } from 'antd';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const AppealsMap = ({ appeals, onMarkerClick }) => {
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

  const defaultCenter = appeals.length > 0
    ? [appeals[0].latitude, appeals[0].longitude]
    : [53.2205, 63.6283];

  return (
    <Card title="Карта обращений" style={{ height: '100%' }}>
      <div style={{ height: '600px', width: '100%' }}>
        <MapContainer
          center={defaultCenter}
          zoom={13}
          style={{ height: '100%', width: '100%' }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {appeals.map((appeal) => (
            <Marker
              key={appeal.id}
              position={[appeal.latitude, appeal.longitude]}
              eventHandlers={{
                click: () => onMarkerClick(appeal),
              }}
            >
              <Popup>
                <div>
                  <strong>ID: {appeal.id}</strong>
                  <br />
                  <strong>Категория:</strong> {appeal.category}
                  <br />
                  <strong>Адрес:</strong> {appeal.address}
                  <br />
                  <Tag color={getStatusColor(appeal.status)} style={{ marginTop: '8px' }}>
                    {appeal.status}
                  </Tag>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </Card>
  );
};

export default AppealsMap;
