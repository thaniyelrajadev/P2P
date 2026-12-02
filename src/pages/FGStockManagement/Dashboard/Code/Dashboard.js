import React, { useState } from 'react';
import { Pie, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from 'chart.js';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import './Dashboard.css';
import AgingDashboardTable from '../../AgingDashboard/Table/AgingDashboardTable';
import Table from '../../../../Components/tables/Table';

// Register Chart.js components
ChartJS.register(ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const Dashboard = () => {
    const [data, setData] = useState([
        {},
        {
            'product': "Nano Super",
            'nobundle': "5000",
        },
        {},
        {
            'product': "Nano Delux",
            'nobundle': "2000",
        },
        {},
        {
            'product': "Nano Good",
            'nobundle': "40000",
        },
        {},
        {
            'product': "Total",
            'nobundle': "47000",
        },
    ]);

    const chartData = {
        labels: ['Red', 'Blue', 'Yellow', 'Green', 'Purple'],
        datasets: [
            {
                label: 'Value',
                data: [12, 19, 3, 5, 2],
                backgroundColor: [
                    'rgba(255, 99, 132, 0.2)',
                    'rgba(54, 162, 235, 0.2)',
                    'rgba(255, 206, 86, 0.2)',
                    'rgba(75, 192, 192, 0.2)',
                    'rgba(153, 102, 255, 0.2)',
                ],
                borderColor: [
                    'rgba(255, 99, 132, 1)',
                    'rgba(54, 162, 235, 1)',
                    'rgba(255, 206, 86, 1)',
                    'rgba(75, 192, 192, 1)',
                    'rgba(153, 102, 255, 1)',
                ],
                borderWidth: 1,
            },
        ],
    };

    const actions = ["Add", "Edit", 'Delete'];

    const showFormHandler = (item, action) => () => {
        console.log(action);
    };

    return (
        <div className="dashboard">
            <div className="chart-container">
                <Paper className="pie-chart-container">
                    <Typography variant="h5" align="right" gutterBottom>
                        Pie Chart
                    </Typography>
                    <Pie data={chartData} />
                </Paper>
                <Paper className="bar-chart-container">
                    <Typography variant="h5" align="center" gutterBottom>
                        Bar Chart
                    </Typography>
                    <Bar data={chartData} />
                </Paper>
            </div>
            <div className="table-container">
                <Table 
                    cols={AgingDashboardTable(showFormHandler, actions)}
                    data={data}
                    hideSNo={true}
                    hideSearchIcon={true}
                />
            </div>
        </div>
    );
};

export default Dashboard;
