import { useState, useEffect } from 'react';
import apiClient from '../../../../lib/axios';
import dummyData from '../data/dashboardDummy.json';

const USE_DUMMY = false;

export const useDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        
        let responseData;
        
        if (USE_DUMMY) {
          // Simulasi delay API
          await new Promise(resolve => setTimeout(resolve, 500));
          console.log('📦 Using DUMMY data...');
          responseData = dummyData;
        } else {
          // Fetch dari API menggunakan apiClient
          console.log('🌐 Fetching from API...');
          const response = await apiClient.get('/dashboard-school');
          responseData = response.data.data;
        }
        
        // Transform data dari backend ke format yang dibutuhkan frontend
        const transformedData = transformBackendData(responseData);
        setData(transformedData);
        setError(null);
      } catch (err) {
        console.error('❌ Error fetching dashboard:', err);
        setError(err.message || 'Failed to fetch dashboard data');
        
        // Fallback ke dummy data jika error
        console.log('📦 Fallback to dummy data...');
        const transformedDummy = transformBackendData(dummyData);
        setData(transformedDummy);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  // Function untuk refresh data
  const refetch = async () => {
    try {
      setLoading(true);
      
      let responseData;
      
      if (USE_DUMMY) {
        await new Promise(resolve => setTimeout(resolve, 500));
        console.log('📦 Refetching DUMMY data...');
        responseData = dummyData;
      } else {
        console.log('🌐 Refetching from API...');
        const response = await apiClient.get('/dashboard-school');
        responseData = response.data.data;
      }
      
      const transformedData = transformBackendData(responseData);
      setData(transformedData);
      setError(null);
    } catch (err) {
      console.error('❌ Error refetching dashboard:', err);
      setError(err.message || 'Failed to refetch dashboard data');
    } finally {
      setLoading(false);
    }
  };

  return { data, loading, error, refetch, isDummy: USE_DUMMY };
};

// Function untuk transform data dari backend ke format frontend
const transformBackendData = (backendData) => {
  return {
    // Summary cards data
    countData: {
      total_classes: backendData.summary?.total_classrooms || 0,
      total_teachers: backendData.summary?.total_teachers || 0,
      total_students: backendData.summary?.total_students || 0,
      total_journals: backendData.summary?.total_journals || 0
    },
    
    // Trend data (jika backend belum provide, gunakan dummy)
    trendData: backendData.trendData || {
      classes_trend: { value: 4, period: "30 hari", type: "increase" },
      teachers_trend: { value: 4, period: "30 hari", type: "increase" },
      students_trend: { value: 12, period: "30 hari", type: "decrease" },
      journals_trend: { value: 12, period: "30 hari", type: "decrease" }
    },
    
    // Chart Students - transform dari backend
    chart_students: (backendData.chart_students || []).map(item => ({
      subject: item.lesson || item.subject,
      siswa: item.total_students || item.siswa || 0
    })),
    
    // Chart Transactions - transform dari backend
    chart_transactions: (backendData.chart_transactions || []).map(item => ({
      year: String(item.year),
      jumlah: item.total_transactions || item.jumlah || 0
    })),
    
    // Chart Teachers - transform dari backend
    chart_teacher_addition: (backendData.chart_teachers || []).map(item => ({
      year: String(item.year),
      total_guru: item.total_teachers || item.total_guru || 0,
      guru_baru: item.new_teachers || item.guru_baru || 0
    })),
    
    // Recent Teachers - transform dari backend
    recent_teachers: (backendData.latest_teachers || []).map(teacher => ({
      name: teacher.name,
      // Jika photo null, generate avatar dari nama
      avatar: teacher.photo || `https://ui-avatars.com/api/?name=${encodeURIComponent(teacher.name)}&background=random&color=fff`,
      join_date: teacher.joined_at || teacher.join_date,
      status: "Bergabung Pada"
    }))
  };
};