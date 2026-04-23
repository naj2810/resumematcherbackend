import mongoose, { Document, Schema } from 'mongoose';

export interface IResume extends Document {
    userId: mongoose.Types.ObjectId;
    filename: string;
    extractedText: string;
    fileData: Buffer;
    contentType: string;
}

const ResumeSchema: Schema = new Schema({
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    filename: { type: String, required: true },
    extractedText: { type: String, required: true },
    fileData: { type: Buffer, required: true },
    contentType: { type: String, required: true }
}, { timestamps: true });

export default mongoose.model<IResume>('Resume', ResumeSchema);
