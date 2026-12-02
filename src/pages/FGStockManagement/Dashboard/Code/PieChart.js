// src/components/PieChart.js
import React from 'react';
import { Pie } from 'react-chartjs-2';

const PieChart = ({ data }) => {
    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
    };

    const chartData = {
        labels: data.labels,
        datasets: [
            {
                label: 'Pie Chart',
                data: data.values,
                backgroundColor: [
                    'rgba(255, 99, 132, 0.6)',
                    'rgba(54, 162, 235, 0.6)',
                    'rgba(255, 206, 86, 0.6)',
                    'rgba(75, 192, 192, 0.6)',
                    'rgba(153, 102, 255, 0.6)',
                ],
                borderWidth: 1,
            },
        ],
    };

    return <Pie data={chartData} options={chartOptions} />;
};

export default PieChart;
