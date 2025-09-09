import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from 'react-leaflet';
import { motion } from 'framer-motion';
import 'leaflet/dist/leaflet.css';

interface ContaminationPoint {
  id: number;
  lat: number;
  lng: number;
  level: number;
  name: string;
  type: string;
}

const contamationData: ContaminationPoint[] = [
  { id: 1, lat: 40.7128, lng: -74.0060, level: 85, name: "NYC Site A", type: "Industrial" },
  { id: 2, lat: 40.7580, lng: -73.9855, level: 62, name: "NYC Site B", type: "Residential" },
  { id: 3, lat: 40.6782, lng: -73.9442, level: 93, name: "NYC Site C", type: "Industrial" },
  { id: 4, lat: 40.7831, lng: -73.9712, level: 45, name: "NYC Site D", type: "Parks" },
  { id: 5, lat: 40.7282, lng: -73.7949, level: 71, name: "Queens Site", type: "Mixed" },
];

const getColor = (level: number) => {
  if (level < 30) return '#4ade80'; // Green
  if (level < 60) return '#fbbf24'; // Yellow
  if (level < 80) return '#f97316'; // Orange
  return '#ef4444'; // Red
};

const getRadius = (level: number) => {
  return Math.max(8, (level / 100) * 25);
};

const GISHeatmap: React.FC = () => {
  const [selectedPoint, setSelectedPoint] = useState<ContaminationPoint | null>(null);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay: 0.6 }}
      className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Contamination Heatmap
        </h3>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 text-sm">
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span className="text-gray-600 dark:text-gray-400">Low</span>
          </div>
          <div className="flex items-center space-x-2 text-sm">
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <span className="text-gray-600 dark:text-gray-400">Medium</span>
          </div>
          <div className="flex items-center space-x-2 text-sm">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <span className="text-gray-600 dark:text-gray-400">High</span>
          </div>
        </div>
      </div>

      <div className="h-80 rounded-lg overflow-hidden">
        <MapContainer
          center={[40.7128, -74.0060]}
          zoom={11}
          style={{ height: '100%', width: '100%' }}
          className="rounded-lg"
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          />
          
          {contamationData.map((point) => (
            <CircleMarker
              key={point.id}
              center={[point.lat, point.lng]}
              radius={getRadius(point.level)}
              fillColor={getColor(point.level)}
              color="white"
              weight={2}
              opacity={1}
              fillOpacity={0.7}
              eventHandlers={{
                click: () => setSelectedPoint(point),
              }}
            >
              <Popup>
                <div className="p-2">
                  <h4 className="font-semibold text-gray-900">{point.name}</h4>
                  <p className="text-sm text-gray-600">Type: {point.type}</p>
                  <p className="text-sm text-gray-600">
                    Contamination Level: <span className="font-medium">{point.level}%</span>
                  </p>
                </div>
              </Popup>
            </CircleMarker>
          ))}
        </MapContainer>
      </div>

      {selectedPoint && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
        >
          <h4 className="font-semibold text-gray-900 dark:text-white">{selectedPoint.name}</h4>
          <div className="grid grid-cols-2 gap-2 mt-2 text-sm">
            <div>
              <span className="text-gray-500 dark:text-gray-400">Type:</span>
              <span className="ml-2 text-gray-900 dark:text-white">{selectedPoint.type}</span>
            </div>
            <div>
              <span className="text-gray-500 dark:text-gray-400">Level:</span>
              <span className="ml-2 font-medium text-gray-900 dark:text-white">{selectedPoint.level}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default GISHeatmap;