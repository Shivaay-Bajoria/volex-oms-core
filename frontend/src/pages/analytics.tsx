import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid, PieChart, ResponsiveContainer, Pie, Cell } from "recharts";
import { FaArrowLeft, FaShareAlt } from "react-icons/fa";


export default function Analytics() {
    const navigate = useNavigate();

    //Mock Data for UI
    const performanceData = Array.from({length: 30}, (_, i) => ({
        day: i + 1,
        value: 10500 + Math.random() * 200000 + (i * 5000)
    }));

    const sectorData = [
        { name: 'Technology', value: 45, color: '#FFD700' },
        { name: 'Finance', value: 30, color: '#00C49F' },   
        { name: 'Energy', value: 25, color: '#0088FE' },
    ];

    //Styles
    const cardTitleStyle = {
        color: '#e1e1e1',
        fontSize: '16px',
        fontWeight: '600',
        margin: '0 0 15px 0'
    };

    const cardStyle = {
        backgroundColor: '#161619',
        borderRadius: '12px',
        border: '1px solid #222',
        boxShadow: '0 4px 20px rgba(0,0,0,0.2)'
    };

    //SubComponents
    function GaugeChart({ value, color}: {value: number, color: string}) {
        const data = [
            {name: 'Value'}
        ]
    }

}