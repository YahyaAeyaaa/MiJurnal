/**
 * Transform API response to chart data formats
 */

const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
const dayNames = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
const dayNamesEnglish = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

/**
 * Transform monthly_visitor to websiteVisitorsData format
 * @param {Object} monthlyVisitor - Object with month keys (01-12) and visitor counts
 * @returns {Array} Array of objects with month, visitors2024, visitors2025
 */
export const transformMonthlyVisitor = (monthlyVisitor) => {
  const currentYear = new Date().getFullYear();
  const lastYear = currentYear - 1;
  
  return monthNames.map((month, index) => {
    const monthKey = String(index + 1).padStart(2, '0');
    const visitors = monthlyVisitor[monthKey] || 0;
    
    // For now, we only have current year data, so we'll use it for both years
    // You can adjust this logic based on your needs
    return {
      month,
      visitors2024: index < 6 ? visitors : 0, // Placeholder for last year
      visitors2025: visitors
    };
  });
};

/**
 * Transform chart_users to userData format
 * @param {Object} chartUsers - Object with day keys and user counts
 * @returns {Array} Array of objects with day and users
 */
export const transformChartUsers = (chartUsers) => {
  return dayNamesEnglish.map((dayEnglish, index) => {
    const dayIndonesian = dayNames[index];
    const users = chartUsers[dayEnglish] || 0;
    
    return {
      day: dayIndonesian,
      users
    };
  });
};

/**
 * Transform chart_transactions to appData format
 * @param {Object} chartTransactions - Object with year keys and transaction counts
 * @returns {Array} Array of objects with year and apps
 */
export const transformChartTransactions = (chartTransactions) => {
  return Object.keys(chartTransactions)
    .sort()
    .map(year => ({
      year,
      apps: chartTransactions[year] || 0
    }));
};

/**
 * Transform chart_teacher to teacherData format
 * @param {Array} chartTeacher - Array of teacher data by year
 * @returns {Array} Array of objects with year, totalGuru, guruBaru
 */
export const transformChartTeacher = (chartTeacher) => {
  return chartTeacher.map(item => ({
    year: String(item.year),
    totalGuru: item.total_teachers || 0,
    guruBaru: item.new_teachers || 0
  }));
};

/**
 * Transform countData to jumlahSiswaData format
 * @param {Object} countData - Object with student counts
 * @returns {Array} Array of objects with year, tahunLalu, tahunIni
 */
export const transformJumlahSiswa = (countData) => {
  const currentYear = new Date().getFullYear();
  const years = [];
  
  // Generate last 6 years
  for (let i = 5; i >= 0; i--) {
    const year = currentYear - i;
    const isCurrentYear = i === 0;
    
    years.push({
      year: String(year),
      tahunLalu: isCurrentYear ? (countData.student_last_year || 0) : 0,
      tahunIni: isCurrentYear ? (countData.student_this_year || 0) : 0
    });
  }
  
  return years;
};

/**
 * Transform all dashboard data
 * @param {Object} apiData - Raw API response data
 * @returns {Object} Transformed data ready for components
 */
export const transformDashboardData = (apiData) => {
  if (!apiData) return null;
  
  return {
    countData: apiData.countData || {},
    websiteVisitorsData: transformMonthlyVisitor(apiData.monthly_visitor || {}),
    userData: transformChartUsers(apiData.chart_users || {}),
    appData: transformChartTransactions(apiData.chart_transactions || {}),
    teacherData: transformChartTeacher(apiData.chart_teacher || []),
    jumlahSiswaData: transformJumlahSiswa(apiData.countData || {})
  };
};

