/**
 * PowerLevelChart - The main visualization of the Hunter's power progression
 * Shows the balance fluctuation over time with Monarch Gold styling
 */
import React from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import './PowerLevelChart.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const PowerLevelChart = ({ trades = [], initialBalance = 10000 }) => {
  // Generate chart data from trades
  const generateChartData = () => {
    if (trades.length === 0) {
      return {
        labels: ['Start'],
        datasets: [{
          label: 'Power Level',
          data: [initialBalance],
          borderColor: '#FFD700',
          backgroundColor: 'rgba(255, 215, 0, 0.4)',
          borderWidth: 3,
          fill: true,
          tension: 0.1,
          pointBackgroundColor: '#FFD700',
          pointBorderColor: '#FFD700',
          pointHoverBackgroundColor: '#FFD700',
          pointHoverBorderColor: '#FFFFFF',
          pointRadius: 6,
          pointHoverRadius: 8,
        }]
      };
    }

    // Sort trades by date
    const sortedTrades = [...trades].sort((a, b) => new Date(a.date) - new Date(b.date));
    
    let runningBalance = initialBalance;
    const balanceHistory = [runningBalance];
    const labels = ['Start'];

    sortedTrades.forEach((trade, index) => {
      runningBalance += trade.pnl || 0;
      balanceHistory.push(runningBalance);
      labels.push(`Trade ${index + 1}`);
    });

    return {
      labels,
      datasets: [{
        label: 'Power Level',
        data: balanceHistory,
        borderColor: '#FFD700',
        backgroundColor: 'rgba(255, 215, 0, 0.4)',
        borderWidth: 3,
        fill: true,
        tension: 0.1,
        pointBackgroundColor: '#FFD700',
        pointBorderColor: '#FFD700',
        pointHoverBackgroundColor: '#FFD700',
        pointHoverBorderColor: '#FFFFFF',
        pointRadius: 6,
        pointHoverRadius: 8,
      }]
    };
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        backgroundColor: 'rgba(16, 17, 40, 0.95)',
        titleColor: '#F8F8FF',
        bodyColor: '#F8F8FF',
        borderColor: '#7F5AF0',
        borderWidth: 1,
        titleFont: {
          family: 'Orbitron',
          size: 14,
          weight: 'bold'
        },
        bodyFont: {
          family: 'Orbitron',
          size: 12
        },
        callbacks: {
          title: function(context) {
            return `[${context[0].label}]`;
          },
          label: function(context) {
            const value = context.parsed.y;
            const formatted = new Intl.NumberFormat('en-US', {
              style: 'currency',
              currency: 'USD'
            }).format(value);
            return `POWER: ${formatted}`;
          }
        }
      }
    },
    scales: {
      x: {
        grid: {
          color: 'rgba(127, 90, 240, 0.2)',
          borderColor: 'rgba(127, 90, 240, 0.5)'
        },
        ticks: {
          color: '#8D99AE',
          font: {
            family: 'Orbitron',
            size: 10
          }
        }
      },
      y: {
        grid: {
          color: 'rgba(127, 90, 240, 0.2)',
          borderColor: 'rgba(127, 90, 240, 0.5)'
        },
        ticks: {
          color: '#8D99AE',
          font: {
            family: 'Orbitron',
            size: 10
          },
          callback: function(value) {
            return new Intl.NumberFormat('en-US', {
              style: 'currency',
              currency: 'USD',
              minimumFractionDigits: 0,
              maximumFractionDigits: 0
            }).format(value);
          }
        }
      }
    },
    interaction: {
      intersect: false,
      mode: 'index'
    }
  };

  return (
    <div className="power-level-chart">
      <Line data={generateChartData()} options={chartOptions} />
    </div>
  );
};

export default PowerLevelChart;