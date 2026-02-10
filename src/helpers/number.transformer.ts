export function transformToShorttenedDisplayedNumber(num: number): string {
    if (num > 999) {
        var numLevel = 1;
        while (num > 999) {
            numLevel *= 1000;
            num /= 1000;
        }
        
        num = Math.floor(num * 10) / 10;
        var suffix = "";
        switch (numLevel) {
            case 1000000:
                suffix = "m";
                break;
            case 1000:
                suffix = "k";
                break;
            default:
                suffix = "?";
                break;
        }

        return `${num}${suffix}`;
    }

    return num.toString();
}
