export function transformToShorttenedDisplayedNumber(num: number): string {
    if (num > 999) {
        var numLevel = 0;
        while (num > 999) {
            numLevel += 1;
            num /= 1000;
        }
        
        num = Math.floor(num * 10) / 10;
        var suffix = "";
        switch (numLevel) {
            case 3:
                suffix = "b";
                break;
            case 2:
                suffix = "m";
                break;
            case 1:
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
