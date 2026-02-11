export interface Media {
    id: number;
    url: string;
    type: 'IMAGE' | 'VIDEO';
    order: number;
    width: number;
    height: number;
}