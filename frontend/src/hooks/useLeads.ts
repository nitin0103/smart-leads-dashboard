import { useState, useEffect, useCallback } from 'react';
import { Lead, LeadFilters, PaginationMeta } from '../types';
import { leadsAPI } from '../api/services';
import toast from 'react-hot-toast';

const defaultFilters: LeadFilters = { status: '', source: '', search: '', sort: 'latest', page: 1 };

export function useLeads(debouncedSearch: string, filters: Omit<LeadFilters, 'search'>) {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [meta, setMeta] = useState<PaginationMeta | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const fetchLeads = useCallback(async () => {
    setIsLoading(true);
    try {
      const params = { ...filters, search: debouncedSearch };
      const { data } = await leadsAPI.getLeads(params);
      setLeads(data.data);
      setMeta(data.meta);
    } catch {
      toast.error('Failed to fetch leads');
    } finally {
      setIsLoading(false);
    }
  }, [debouncedSearch, filters]);

  useEffect(() => { fetchLeads(); }, [fetchLeads]);

  return { leads, meta, isLoading, refetch: fetchLeads };
}

export { defaultFilters };