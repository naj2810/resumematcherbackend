const pdfParse = require('pdf-parse');

export const extractTextFromPDFBuffer = async (buffer: Buffer): Promise<string> => {
    try {
        const data = await pdfParse(buffer);
        return data.text;
    } catch (error: any) {
        console.error('Error parsing PDF:', error);
        throw new Error(error.message || 'Failed to parse PDF document.');
    }
};
