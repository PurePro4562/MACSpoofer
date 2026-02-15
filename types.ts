
export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface DownloadOption {
  platform: string;
  version: string;
  size: string;
  url: string;
  icon: string;
}
