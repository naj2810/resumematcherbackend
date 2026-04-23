import PDFDocument from 'pdfkit';

export const generateResumePDF = (content: string): Promise<Buffer> => {
    return new Promise((resolve, reject) => {
        try {
            const doc = new PDFDocument({ margin: 50 });
            const buffers: Buffer[] = [];

            doc.on('data', buffers.push.bind(buffers));
            doc.on('end', () => {
                const pdfData = Buffer.concat(buffers);
                resolve(pdfData);
            });

            // Very basic professional styling
            doc.font('Helvetica');
            doc.fontSize(12);

            // Split by newlines and print
            const lines = content.split('\n');
            lines.forEach((line) => {
                if (line.trim().startsWith('#')) {
                    doc.moveDown();
                    doc.fontSize(16).font('Helvetica-Bold').text(line.replace(/#/g, '').trim());
                    doc.fontSize(12).font('Helvetica');
                    doc.moveDown();
                } else if (line.trim().startsWith('-') || line.trim().startsWith('*')) {
                    doc.text(`   • ${line.substring(1).trim()}`);
                } else {
                    doc.text(line.trim());
                }
            });

            doc.end();
        } catch (err) {
            reject(err);
        }
    });
};
