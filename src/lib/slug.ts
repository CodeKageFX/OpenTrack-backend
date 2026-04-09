export function generateSnug(sentence: string): string {
    return sentence.split(" ").join("-").toLowerCase() + "-" + Math.random().toString(36).substring(2, 8);
}