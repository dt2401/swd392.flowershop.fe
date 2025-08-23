import apiClient from './client';

interface DeliverySlot {
  id: string;
  date: string;
  timeSlot: string;
  available: boolean;
}

interface DeliveryAddress {
  id?: string;
  userId?: string;
  fullName: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  zipCode: string;
  phone: string;
  isDefault: boolean;
}

export const deliveryApi = {
  // Get available delivery slots
  getAvailableSlots: async (startDate: string, endDate: string): Promise<DeliverySlot[]> => {
    try {
      const response = await apiClient.get('/delivery/slots', {
        params: { startDate, endDate }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching delivery slots:', error);
      return generateMockDeliverySlots(new Date(startDate), new Date(endDate));
    }
  },
  
  // Schedule a delivery
  scheduleDelivery: async (orderId: string, slotId: string, addressId: string): Promise<any> => {
    try {
      const response = await apiClient.post('/delivery/schedule', {
        orderId, 
        slotId, 
        addressId
      });
      return response.data;
    } catch (error) {
      console.error('Error scheduling delivery:', error);
      throw new Error('Failed to schedule delivery');
    }
  },
  
  // Get user's saved delivery addresses
  getSavedAddresses: async (): Promise<DeliveryAddress[]> => {
    try {
      const response = await apiClient.get('/delivery/addresses');
      return response.data;
    } catch (error) {
      console.error('Error fetching saved addresses:', error);
      return mockAddresses;
    }
  },
  
  // Add a new delivery address
  addAddress: async (address: DeliveryAddress): Promise<DeliveryAddress> => {
    try {
      const response = await apiClient.post('/delivery/addresses', address);
      return response.data;
    } catch (error) {
      console.error('Error adding address:', error);
      return {
        ...address,
        id: `address-${Date.now()}`
      };
    }
  },
  
  // Update a delivery address
  updateAddress: async (id: string, address: DeliveryAddress): Promise<DeliveryAddress> => {
    try {
      const response = await apiClient.put(`/delivery/addresses/${id}`, address);
      return response.data;
    } catch (error) {
      console.error(`Error updating address ${id}:`, error);
      throw new Error('Failed to update address');
    }
  },
  
  // Delete a delivery address
  deleteAddress: async (id: string): Promise<void> => {
    try {
      await apiClient.delete(`/delivery/addresses/${id}`);
    } catch (error) {
      console.error(`Error deleting address ${id}:`, error);
      throw new Error('Failed to delete address');
    }
  }
};

// Mock data helpers
function generateMockDeliverySlots(startDate: Date, endDate: Date): DeliverySlot[] {
  const slots = [];
  const currentDate = new Date(startDate);
  
  while (currentDate <= endDate) {
    // Skip Sundays (delivery not available)
    if (currentDate.getDay() !== 0) {
      const dateStr = currentDate.toISOString().split('T')[0];
      
      // Morning slot (9am-12pm)
      slots.push({
        id: `${dateStr}-morning`,
        date: dateStr,
        timeSlot: 'Morning (9am-12pm)',
        available: Math.random() > 0.3 // 70% chance of being available
      });
      
      // Afternoon slot (12pm-5pm)
      slots.push({
        id: `${dateStr}-afternoon`,
        date: dateStr,
        timeSlot: 'Afternoon (12pm-5pm)',
        available: Math.random() > 0.2 // 80% chance of being available
      });
      
      // Evening slot (5pm-8pm)
      slots.push({
        id: `${dateStr}-evening`,
        date: dateStr,
        timeSlot: 'Evening (5pm-8pm)',
        available: Math.random() > 0.4 // 60% chance of being available
      });
    }
    
    // Move to next day
    currentDate.setDate(currentDate.getDate() + 1);
  }
  
  return slots;
}

const mockAddresses: DeliveryAddress[] = [
  {
    id: 'addr-1',
    userId: 'user-1',
    fullName: 'John Doe',
    addressLine1: '123 Main St',
    city: 'New York',
    state: 'NY',
    zipCode: '10001',
    phone: '(555) 123-4567',
    isDefault: true
  },
  {
    id: 'addr-2',
    userId: 'user-1',
    fullName: 'John Doe',
    addressLine1: '456 Office Blvd',
    addressLine2: 'Suite 500',
    city: 'New York',
    state: 'NY',
    zipCode: '10002',
    phone: '(555) 987-6543',
    isDefault: false
  }
];