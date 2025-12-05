import { useState, useEffect } from 'react';
import { fetchApplications } from '../../../features/admin/application/services/applicationService';

/**
 * Hook untuk generate menu items aplikasi secara dinamis dari API
 * @returns {Object} { menuItems, isLoading, error }
 */
export const useApplicationMenuItems = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadApplications = async () => {
      try {
        setIsLoading(true);
        setError(null);
        
        const response = await fetchApplications();
        const applications = response.applications || [];
        
        // Generate menu items untuk setiap aplikasi
        const generatedItems = applications.map((app) => ({
          label: app.leadInText || app.name,
          children: [
            {
              label: 'Hero Section',
              to: `/admin/aplikasi/${app.slug}/hero`,
            },
            {
              label: 'Feature Section',
              to: `/admin/aplikasi/${app.slug}/feature`,
            },
            {
              label: 'Testimonial Section',
              to: `/admin/aplikasi/${app.slug}/testimonial`,
            },
            {
              label: 'FAQ Section',
              to: `/admin/aplikasi/${app.slug}/faq`,
            },
          ],
        }));

        setMenuItems(generatedItems);
      } catch (err) {
        console.error('Failed to load applications for sidebar:', err);
        setError(err.message || 'Gagal memuat daftar aplikasi');
        setMenuItems([]);
      } finally {
        setIsLoading(false);
      }
    };

    loadApplications();
  }, []);

  return { menuItems, isLoading, error };
};

