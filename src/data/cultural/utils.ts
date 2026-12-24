export const getRegionalCuisines = (regionId: string) => {
  const regionalCuisines = {
    'north-india': ['Butter Chicken', 'Chole Bhature', 'Kebabs', 'Biryani', 'Paratha'],
    'south-india': ['Dosa', 'Idli Sambar', 'Fish Curry', 'Hyderabadi Biryani', 'Appam'],
    'east-india': ['Fish Curry', 'Rosogolla', 'Litti Chokha', 'Momos', 'Pitha'],
    'west-india': ['Dhokla', 'Vada Pav', 'Vindaloo', 'Dal Baati Churma', 'Pav Bhaji'],
    'central-india': ['Poha', 'Jalebi', 'Bhutte Ka Kees', 'Daal Bafla', 'Indori Namkeen'],
    'northeast-india': ['Bamboo Shoot Curry', 'Axone', 'Jadoh', 'Smoked Meat', 'Rice Beer']
  };
  
  return regionalCuisines[regionId as keyof typeof regionalCuisines] || 
         regionalCuisines['north-india'];
};
