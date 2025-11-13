import React, { useState, useEffect } from 'react';
import { Bar, Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';
import './Dashboard.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const Dashboard = ({ data }) => {
  const [filteredData, setFilteredData] = useState(data);
  const [timeFilter, setTimeFilter] = useState('all'); // 'all', 'last_week', 'last_month'
  const [categoryFilter, setCategoryFilter] = useState('all'); // 'all', atau nama kategori

  useEffect(() => {
    let tempData = [...data];

    // Filter berdasarkan kategori
    if (categoryFilter !== 'all') {
      tempData = tempData.filter(item => item.category === categoryFilter);
    }

    // Filter berdasarkan waktu (contoh sederhana, Anda perlu menyesuaikan dengan data asli Anda)
    // Asumsi data memiliki properti 'createdAt' atau semacamnya
    // Untuk dummyjson, kita mungkin tidak punya data waktu yang bagus, jadi ini lebih ke placeholder
    const now = new Date();
    if (timeFilter === 'last_week') {
      const oneWeekAgo = new Date(now.setDate(now.getDate() - 7));
      tempData = tempData.filter(item => new Date(item.createdAt) > oneWeekAgo); // Asumsi item.createdAt ada
    } else if (timeFilter === 'last_month') {
      const oneMonthAgo = new Date(now.setMonth(now.getMonth() - 1));
      tempData = tempData.filter(item => new Date(item.createdAt) > oneMonthAgo); // Asumsi item.createdAt ada
    }

    setFilteredData(tempData);
  }, [data, timeFilter, categoryFilter]);

  // Data untuk grafik
  const productCategories = [...new Set(data.map(item => item.category))];
  const productsByCategory = productCategories.map(cat =>
    filteredData.filter(item => item.category === cat).length
  );

  const barChartData = {
    labels: productCategories,
    datasets: [
      {
        label: 'Jumlah Produk per Kategori',
        data: productsByCategory,
        backgroundColor: 'rgba(75, 192, 192, 0.6)',
        borderColor: 'rgba(75, 192, 192, 1)',
        borderWidth: 1,
      },
    ],
  };

  const lineChartData = {
    labels: filteredData.map(item => item.title), // Contoh: menggunakan nama produk
    datasets: [
      {
        label: 'Harga Produk',
        data: filteredData.map(item => item.price),
        fill: false,
        backgroundColor: 'rgba(153, 102, 255, 0.6)',
        borderColor: 'rgba(153, 102, 255, 1)',
      },
    ],
  };

  return (
    <div className="dashboard-container">
      <div className="filters">
        <label htmlFor="time-filter">Filter Waktu:</label>
        <select id="time-filter" value={timeFilter} onChange={(e) => setTimeFilter(e.target.value)}>
          <option value="all">Semua</option>
          <option value="last_week">Minggu Terakhir</option>
          <option value="last_month">Bulan Terakhir</option>
        </select>

        <label htmlFor="category-filter">Filter Kategori:</label>
        <select id="category-filter" value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
          <option value="all">Semua Kategori</option>
          {productCategories.map(category => (
            <option key={category} value={category}>{category}</option>
          ))}
        </select>
      </div>

      <div className="stats-cards">
        <div className="stat-card">
          <h3>Total Produk</h3>
          <p>{filteredData.length}</p>
        </div>
        <div className="stat-card">
          <h3>Harga Rata-rata</h3>
          <p>${(filteredData.reduce((sum, item) => sum + item.price, 0) / filteredData.length || 0).toFixed(2)}</p>
        </div>
        {}
      </div>

      <div className="charts-container">
        <div className="chart-item">
          <h2>Distribusi Produk per Kategori</h2>
          <Bar data={barChartData} />
        </div>
        <div className="chart-item">
          <h2>Harga Produk</h2>
          <Line data={lineChartData} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;