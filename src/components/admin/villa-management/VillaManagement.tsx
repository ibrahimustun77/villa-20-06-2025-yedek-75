
import React, { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchVillas } from '@/services/villaService';
import { fetchVillaTypes } from '@/services/villaTypeService';
import { useAuth } from '@/contexts/AuthContext';
import { useVillaManagement } from './useVillaManagement';
import VillaDialogManager from './VillaDialogManager';
import ManagementHeader from './ManagementHeader';
import SearchBar from './SearchBar';
import TabNavigation from './TabNavigation';
import VillasList from './VillasList';
import VillaTypesList from './VillaTypesList';
import { toast } from 'sonner';

const VillaManagement: React.FC = () => {
  const {
    activeTab,
    searchQuery,
    isDialogOpen,
    setActiveTab,
    setSearchQuery,
    setIsDialogOpen,
    handleAddVilla,
    handleEditVilla, 
    handleDeleteVilla,
    handleCopyVilla,
    handleAddVillaType,
    handleEditVillaType,
    handleDeleteVillaType,
    handleFormComplete,
    dialogType,
    selectedItem
  } = useVillaManagement();
  
  const { checkAuth, isAuthenticated } = useAuth();
  
  // Fresh data on mount; after create/edit/delete/copy the lists are refreshed
  // via invalidateQueries in useVillaManagement, so no polling is needed.
  const { data: villas = [], isLoading: isLoadingVillas } = useQuery({
    queryKey: ['villas'],
    queryFn: fetchVillas,
    refetchOnMount: true,
    staleTime: 0,
  });

  const { data: villaTypes = [], isLoading: isLoadingVillaTypes } = useQuery({
    queryKey: ['villaTypes'],
    queryFn: fetchVillaTypes,
    refetchOnMount: true,
    staleTime: 0,
  });

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  useEffect(() => {
    if (!isAuthenticated) {
      toast.warning('Yetkili işlemler için lütfen giriş yapın');
    }
  }, [isAuthenticated]);

  return (
    <div className="space-y-6">
      <ManagementHeader 
        activeTab={activeTab}
        onAddVilla={handleAddVilla}
        onAddVillaType={handleAddVillaType}
      />
      
      <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      
      <TabNavigation activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <div>
        {activeTab === 'villas' ? (
          <VillasList
            villas={villas}
            isLoading={isLoadingVillas}
            searchQuery={searchQuery}
            onEdit={handleEditVilla}
            onDelete={handleDeleteVilla}
            onCopy={handleCopyVilla}
          />
        ) : (
          <VillaTypesList
            villaTypes={villaTypes}
            isLoading={isLoadingVillaTypes}
            searchQuery={searchQuery}
            onEdit={handleEditVillaType}
            onDelete={handleDeleteVillaType}
          />
        )}
      </div>
      
      <VillaDialogManager
        isOpen={isDialogOpen}
        setIsOpen={setIsDialogOpen}
        dialogType={dialogType}
        selectedItem={selectedItem}
        onFormComplete={handleFormComplete}
      />
    </div>
  );
};

export default VillaManagement;
