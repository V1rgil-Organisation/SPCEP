export interface Installation {
    id: number;
    userId: number | null;
    name: string;
    description: string | null;
}

export type NewInstallation = Omit<Installation, 'id' | 'userId'>;