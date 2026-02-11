import { Media } from "../pages/home/entities/media.entity";

export function getOrientation(media: Media): 'LANDSCAPE' | 'PORTRAIT' | 'SQUARE' {
    if (media.width > media.height) {
        return "LANDSCAPE";
    } else if (media.width < media.height) {
        return "PORTRAIT";
    } else {
        return 'SQUARE';
    }
}