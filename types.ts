export interface ElementData {
    number: number;
    symbol: string;
    name: string;
    category: string;
    col: number;
    row: number;
    summary: string;
    comicUrl: string | null;
    activityUrl?: string;
}

export type CategoryColors = {
    [key: string]: string;
};

export type CategoryNames = {
    [key: string]: string;
};