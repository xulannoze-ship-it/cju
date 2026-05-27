export type NoticeCategory = '전체' | '학사' | '장학' | '일반' | '행사';

export interface Notice {
  id: string;
  category: Exclude<NoticeCategory, '전체'>;
  title: string;
  content: string;
  date: string;
  author: string;
  views: number;
  important?: boolean;
}

export interface College {
  id: string;
  name: string;
  engName: string;
  iconName: string;
  description: string;
  majors: string[];
  buildingNo: string;
  location: string;
  phone: string;
}

export interface GlobalProgram {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  details: string;
  period: string;
  target: string;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  publisher: string;
  year: string;
  callNumber: string;
  location: string;
  available: boolean;
}

export interface StudyRoom {
  id: string;
  name: string;
  capacity: number;
  availableTimes: string[];
  reservedTimes: { time: string; user: string }[];
}

export interface CampusBuilding {
  id: string;
  name: string;
  number: string;
  description: string;
  coordinateX: number; // For interactive visual map representation
  coordinateY: number;
  floors: {
    floor: string;
    facilities: string[];
  }[];
}
