export type ClothingType = 'Shirts' | 'Pants' | 'Dresses' | 'Jackets' | 'Activewear' | 'Accessories';

export interface Fabric {
  id: string;
  code: string;
  name: string;
  clothingType: ClothingType;
  colorName: string;
  hexCode: string;
  createdAt: string;
}

export type FabricFormData = Omit<Fabric, 'id' | 'code' | 'createdAt'>;

export interface AppSettings {
  compactMode: boolean;
}

export interface UserProfile {
  name: string;
  email: string;
  avatar: string;
  isLoggedIn: boolean;
}
