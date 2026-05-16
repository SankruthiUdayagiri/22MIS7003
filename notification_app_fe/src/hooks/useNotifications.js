import { useState, useEffect, useCallback } from 'react';
import { fetchNotifications } from '../services/api';

import { Log } from '../services/logger';

export const useNotifications = (params = {}) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // Track viewed notifications using LocalStorage
  const [viewedIds, setViewedIds] = useState(() => {
    try {
      const stored = localStorage.getItem('viewedNotifications');
      return stored ? new Set(JSON.parse(stored)) : new Set();
    } catch (e) {
      return new Set();
    }
  });

  const loadData = useCallback(async (currentParams = params) => {
    setLoading(true);
    setError(null);
    try {
      const results = await fetchNotifications(currentParams);
      setData(results);
    } catch (err) {
      setError(err.message);
      Log("frontend", "error", "hook", `useNotifications failed to load data: ${err.message}`);
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(params)]); // stable stringified dependency

  useEffect(() => {
    loadData();
  }, [loadData]);

  const markAsViewed = useCallback((id) => {
    setViewedIds(prev => {
      const newSet = new Set(prev);
      if (!newSet.has(id)) {
        newSet.add(id);
        localStorage.setItem('viewedNotifications', JSON.stringify(Array.from(newSet)));
        Log("frontend", "info", "hook", `Notification marked as viewed: ${id}`);
      }
      return newSet;
    });
  }, []);

  const isViewed = useCallback((id) => {
    return viewedIds.has(id);
  }, [viewedIds]);

  return { data, loading, error, loadData, markAsViewed, isViewed };
};
